import express from 'express'
import { 
  addToCartController, 
  getCartByUserIdController, 
  removeFromCartController, 
  updateItemQuantityController 
} from '../controllers/cart.controller.js'

import authMiddleware from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/add', authMiddleware, addToCartController)
router.post('/remove', authMiddleware, removeFromCartController)
router.post('/update', authMiddleware, updateItemQuantityController)
router.get('/', authMiddleware, getCartByUserIdController)

export default router