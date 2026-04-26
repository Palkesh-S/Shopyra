import express from 'express'
import placeOrderController from '../controllers/order.controller.js'
import authMiddleware from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/place-order', authMiddleware, placeOrderController)

export default router