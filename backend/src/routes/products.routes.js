import express from 'express'
import { createProductController, deleteProductController, getAllProductsController, updateProductController, getSingleProductController } from '../controllers/product.controller.js'

const router = express.Router()

// Route to create a new product
router.post('/add',createProductController)

router.get('/:id', getSingleProductController)

// Route to get all product
router.get('/',getAllProductsController)

// Route to Update a product
router.put('/update/:id', updateProductController)

// Route to =delete a product
router.delete('/delete/:id', deleteProductController)

export default router