import express from 'express'
import { 
  getAddressByUserIdController, 
  saveAddressController 
} from '../controllers/address.controller.js'

import authMiddleware from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/add', authMiddleware, saveAddressController)
router.get('/', authMiddleware, getAddressByUserIdController)

export default router