import express from 'express'
import { placeOrderCod,placeOrderStripe,allOrders,userOrder,updateStatus, verifyStripe } from '../controllers/orderController.js'
import adminAuth from '../middlewares/adminAuth.js'
import authUser from '../middlewares/auth.js'

const orderRouter=express.Router()

//admin
orderRouter.get('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)


//user
orderRouter.post('/place',authUser,placeOrderCod)
orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/userorders',authUser,userOrder)
orderRouter.post('/verifystripe',authUser,verifyStripe)
export default orderRouter