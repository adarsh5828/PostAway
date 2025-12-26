import jwt from "jsonwebtoken";


export const jwtAuthentication=(req,res,next)=>{
    const token = req.headers['authorization'];

    if(!token){
        res.status(404).json({success:false , message: 'Unauthorized!!'});
    }
    try{


        const payload = jwt.verify(token,"iZHvEj5cDlYljE4KX8S7FK1x5VlfGMG2");
        console.log(payload);
        req.userId = payload.userId;


    }catch(err){
        res.status(404).json({success:false , message: 'Unauthorized!!'});
    }

    next();

}