import mongoose from 'mongoose'

const OrderSchema=new mongoose.Schema({
    userId:{type:String,requried:true},
    items:{type:Array,requried:true},
    amount:{type:Number,requried:true},
    address:{type:Object,requried:true},
    status:{type:String,requried:true,default:'Order Placed'},
    paymentMethod:{type:String,requried:true},
    payment:{type:Boolean,requried:true,default:false},
    date:{type:Number,required:true}
})

const orderModel= mongoose.model("Order",OrderSchema)
export default orderModel