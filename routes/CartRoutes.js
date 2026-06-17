import express from 'express'
import { addToCart,getUserCart,updateCart } from '../controllers/authCartController.js'
import authUser from '../middlewares/auth.js'

const CartRouter=express.Router()

CartRouter.get('/get',authUser,getUserCart)
CartRouter.post('/add',authUser,addToCart)
CartRouter.post('/update',authUser,updateCart)

export default CartRouter