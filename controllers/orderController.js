import orderModel from '../models/Order.js'
import User from '../models/User.js'
import Stripe from 'stripe'

const currency='inr'
const deliveryCharge=10

const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)

export const placeOrderCod=async(req,res)=>{
try{
  const {userId,items,amount,address}=req.body 
  const orderData={
    userId,
    items,
    address,
    amount,
    paymentMethod:"COD",
    payment:false,
    date:Date.now()
  }
  const newOrder=new orderModel(orderData)
  await newOrder.save()

  await User.findByIdAndUpdate(userId,{cartData:{}})

  res.json({success:true,message:"Order placed"})

}catch(error){
     console.log(error)
     res.json({success:false,message:error.message})
}
}
export const placeOrderStripe=async(req,res)=>{
  try{
      const {userId,items,amount,address}=req.body 
      const {origin}=req.headers
    const orderData={
    userId,
    items,
    address,
    amount,
    paymentMethod:"Stripe",
    payment:false,
    date:Date.now()
  }
    const newOrder=new orderModel(orderData)
    await newOrder.save()

    const line_items=items.map((item)=>(
      {
        price_data:{
        currency:currency,
        product_data:{
          name:item.name
        },
        unit_amount:item.price *100
        },
        quantity:item.quantity
      }
    ))
   line_items.push({
     price_data:{
        currency:currency,
        product_data:{
          name:'delivery charge'
        },
        unit_amount:deliveryCharge *100
        },
        quantity:1
   })
   const session =await stripe.checkout.sessions.create({
       success_url:`${origin}/verify?success=true&orderId=${newOrder._id}&userId=${userId}`,
       cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
       line_items,
       mode:'payment',

   })
   res.json({success:true,session_url:session.url})
  }catch(error){
     console.log(error)
     res.json({success:false,message:error.message})
  }

}

export const verifyStripe=async(req,res)=>{
  const {orderId,success,userId}=req.body 
  try{
    if(success==='true'){
      await orderModel.findByIdAndUpdate(orderId,{payment:true},{new:true})
      await User.findByIdAndUpdate(userId,{cartData:{}})
      console.log("Database Updated Successfully:", updatedOrder)
      res.json({success:true,message: "Payment Success"})
    }else{
      await orderModel.findByIdAndDelete(orderId)
      res.json({success:false,message: "Payment Cancelled"})
    }
  }catch(error){
   console.log(error)
   res.json({success:false,message:error.message})
  }
}

export const allOrders=async(req,res)=>{
    try{
     const orders=await orderModel.find({})
     res.json({success:true,orders})
    }catch(error){
       console.log(error)
       res.json({success:false,message:error.message})
    }
}
export const userOrder=async(req,res)=>{
try{
  const {userId}=req.body 
  const orders=await orderModel.find({userId})
  res.json({success:true,orders})
}catch(error){
   console.log(error)
    res.json({success:false,message:error.message})
}
}

export const updateStatus=async(req,res)=>{
     try{
      const {orderId,status}=req.body 
      await orderModel.findByIdAndUpdate(orderId,{status})
      res.json({success:true,message:'Status Updated'})
    }catch(error){
       console.log(error)
    res.json({success:false,message:error.message})
     } 
}