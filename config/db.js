import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
const connecttodb=async()=>{
    mongoose.connection.on('connected',()=>{
       console.log('mongodb is connected')
    })
     await mongoose.connect(`${process.env.MONGODB_URL}/e-commerceapp`);
   
}
export default connecttodb