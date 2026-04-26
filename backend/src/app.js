import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import productRoutes from './routes/products.routes.js'
import cartRoutes from './routes/cart.routes.js'
import addressRoutes from './routes/address.route.js'
import orderRoutes from './routes/order.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('API is running')
})

app.use('/api/auth',authRoutes)

app.use('/api/products',productRoutes)

app.use('/api/cart', cartRoutes)

app.use('/api/address', addressRoutes)

app.use('/api/order', orderRoutes)

export default app