import cartModel from "../models/cart.model.js";

const addToCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({
                message: "productId is required"
            });
        }

        let cart = await cartModel.findOne({ userId });

        if (!cart) {
            cart = new cartModel({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {
            const item = cart.items.find(
                (i) => i.productId.toString() === productId
            );

            if (item) item.quantity += 1;
            else cart.items.push({ productId, quantity: 1 });
        }

        await cart.save();

        res.status(201).json({
            message: "Item added to cart",
            cart
        });

    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
};

const removeFromCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        const cart = await cartModel.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Item removed successfully",
            cart
        });

    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
};

const updateItemQuantityController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const cart = await cartModel.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.status(200).json({
            message: "Item quantity updated",
            cart
        });

    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
};

const getCartByUserIdController = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await cartModel
            .findOne({ userId })
            .populate('items.productId');

        if (!cart) {
            return res.status(200).json({ items: [] }); // better UX
        }

        res.status(200).json(cart);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export {
    addToCartController,
    removeFromCartController,
    updateItemQuantityController,
    getCartByUserIdController
};