import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator'
import dotenv from 'dotenv'

dotenv.config()

const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET_KEY,{expiresIn:'3d'})
}

export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Email already registered" });
       
        if(!validator.isEmail(email)){
        return res.status(400).json({ message: "Please Enter a valid email" })
       }
       if(password.length<6){
        return res.status(400).json({ message: "Please Enter a strong password" })
       }
        
       const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            name,
            email,
            password: hashedPassword,
        });

       await user.save();
       const token=createToken(user._id)
        res.json({success:true,token})
        res.status(201).json({ message: "User registered successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
   
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch){
            return res.status(400).json({ message: "Invalid email or password" })}
        else{
            const token = createToken(user._id);
             res.json({success:true,token})
        };

       

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const adminLogin=async(req,res)=>{
   try{
    const {email,password}=req.body 
    if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
        const token=jwt.sign({email,password},process.env.JWT_SECRET_KEY,{expiresIn:'1d'})
     
        res.json({success:true,token})
    }else{
        res.json({success:false,message:"Invaild credentials"})
    }
   }catch(error){
      res.status(500).json({ message: "Server error", error: error.message });
   }
}



