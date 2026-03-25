import jwt  from 'jsonwebtoken';



export const authUser= async(req,res,next)=>{
  try{
   const token = req.cookies?.token;

    if(!token){
      return res.status(401).json({message:"Unauthorized",success:false})
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next(); 
  }catch(error){
    console.log(error);
    return res.status(401).json({message:"Unauthorized",success:false});
  }
}