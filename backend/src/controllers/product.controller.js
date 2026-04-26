import productModel from "../models/product.model.js";

// Create a new Product
const createProductController = async(req,res)=>{
    try {
        if (!req.body.name || !req.body.price) {
            return res.status(400).json({
                message: "Name and price are required"
            });
        }

        const product = await productModel.create(req.body)

        res.status(201).json({
            message: "Product created successfully",
            product
        })
        
    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })
    }
}

// Returning products inside an object, so access using res.data.products in frontend
//  Get All Product
const getAllProductsController = async (req, res) => {
    try {
        // const page = parseInt(req.query.page) || 1;
        // const limit = 5;

        const {search, category} = req.query

        let filter = {}

        if(search){
            filter.name = { $regex: search, $options: 'i' } //Case insenstive search 
        }

        if(category){
            filter.category = category
        }

        const total = await productModel.countDocuments();

        const products = await productModel
            .find(filter)
            // .skip((page - 1) * limit)
            // .limit(limit)
            .sort({ createdAt: -1 });

        res.status(200).json({
            total,
            // page,
            // totalPages: Math.ceil(total / limit),
            products
        });

    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            error: err.message
        });
    }
};

// Update a Product
const updateProductController = async(req,res)=>{
    try {
        const updatedProduct = await productModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            updatedProduct
        })
        
    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })
    }
}

const deleteProductController = async(req,res)=>{
    try {

        const deletedProduct = await productModel.findByIdAndDelete(req.params.id)

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({message: "Product Deleted Successfully",deletedProduct})

    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })
    }
}

const getSingleProductController = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        res.status(200).json({ product })

    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })
    }
}

export { createProductController, getAllProductsController, updateProductController, deleteProductController, getSingleProductController}