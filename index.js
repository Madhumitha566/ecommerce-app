import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connecttodb from './config/db.js'
import userRouter from './routes/authRoutes.js'
import productRouter from './routes/productRoutes.js'
import CartRouter from './routes/CartRoutes.js'
import orderRouter from './routes/orderRoutes.js'
import connectCloudinary from './config/cloudinary.js'
dotenv.config()
const app=express()
const PORT=process.env.PORT||5000
connecttodb()
connectCloudinary()
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true }));
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',CartRouter)
app.use('/api/order',orderRouter)


app.listen(PORT, () => {
    console.log(` Server is listening on port ${PORT}`);  
  });
  

