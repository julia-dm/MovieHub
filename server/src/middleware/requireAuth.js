import jwt from 'jsonwebtoken';

// checks the token before the route runs
export function requireAuth(req,res,next){
    // get the header, it looks like "Bearer eyJhbGci..."
    const header=req.headers.authorization || '';


    // remove "Bearer " and keep only the token
    const token = header.startsWith('Bearer')? header.slice(7):null;

    //no token - stop here
    if(!token){
        return res.status(401).json({ message: 'Not authorized' });
    }
    try {
        // check the token with secret
        const payload =jwt.verify(token,process.env.JWT_SECRET);

        //save user id so next function can use it 
        req.userId=payload.userId;
        // token is ok - go to the route 
        next();
    }
    catch{
// token is fake or expired
return res.status(401).json({message:'Invalid or expired token'})
    }
}