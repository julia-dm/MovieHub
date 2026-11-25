import {Router}  from 'express';
import bcrypt from 'bcryptjs';
import {prisma} from '../db.js';

import jwt from 'jsonwebtoken';


const router = Router();

// POST /api/auth/register
 router.post('/register',async(req,res,next)=>{
    try{
        // data from frontend
        const {name,email,password}=req.body;
    
    // checking if everything is filled down
    if (!name || !email || !password){
        return res.status(400).json({message:'Name, email and password are required'})
    }
    // email without spaces and to lower case 
    const normalizedEmail=email.trim().toLowerCase();
    // email is already in db ??
    const existing=await prisma.user.findUnique({where:{email:normalizedEmail}})
    if (existing){
        return res.status(409).json({ message: 'Email is already registered' });
    }

// hashing pwd
     const passwordHash = await bcrypt.hash(password, 10);

// adding in user's table 
    const user=await prisma.user.create({
        data:{
            name:name.trim(),
            email:normalizedEmail,
            passwordHash
        },
    });
             
    res.status(201).json({
        user:{id:user.id,name:user.name,email:user.email},
    });
}
    catch(err){
        next(err);
    }
});

router.post('/login',async(req,res,next)=>{

try{
const {email,password}=req.body;
if (!email || !password){
   return res.status(400).json({message: 'Email and password are required' })
}




const user=await prisma.user.findUnique({
    where:{email:email.trim().toLowerCase()},
});
const isPasswordCorrect=user && (await bcrypt.compare(password,user.passwordHash));

if(!isPasswordCorrect){
    return res.status(401).json({ message: 'Invalid email or password' })
}

const token=jwt.sign({userId:user.id},process.env.JWT_SECRET,{
    expiresIn: '7d',
});
res.json({
    token,
    user:{id:user.id,name:user.name,email:user.email},
});
}

catch (err) {
    next(err);
  }
})


export default router