import express from 'express'
import { loginUserController, signUpUserController } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/signup', signUpUserController)

router.post('/login', loginUserController)


export default router