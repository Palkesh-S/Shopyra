import orderModel from "../models/order.model.js";
import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";

const placeOrderController = async (req, res) => {
    try {
        const userId = req.user.id; // ✅ from JWT
        const { address } = req.body;

        if (!address) {
            return res.status(400).json({
                message: "Address is required"
            });
        }

        // Get cart
        const cart = await cartModel
            .findOne({ userId })
            .populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        // Prepare order items
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }));

        // Total
        const totalAmount = orderItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        // Reduce stock
        for (let item of cart.items) {
            await productModel.findByIdAndUpdate(
                item.productId._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // Create order
        const order = await orderModel.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod: "COD"
        });

        // Clear cart
        await cartModel.findOneAndUpdate(
            { userId },
            { items: [] }
        );

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Error placing order",
            error: error.message
        });
    }
};

export default placeOrderController;