

import jwt from "jsonwebtoken"



export const sellerLogin =async(req,res)=>{
  try{
      const {email,password} = req.body;
      if(
        email === process.env.SELLER_EMAIL && password === process.env.SELLER_PASSWORD
      ){
        const token = jwt.sign({email},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.cookie("sellerToken",token),{
          httpOnly: true,
          secure:process.env.NODE_ENV === "production" ? "none" : "strict",
          maxAge :7*24*60*60*1000
        }
              res.status(200).json({ message: "login successful",success:true })
      } 

      }catch(error){
        console.error("Error in sellerLogin:",error);
        res.status(500).json({message:"Internal server error"})
      } 
    }


    export const sellerLogout =async(req,res) =>{
      try{
        res.clearCookie("sellerToken",{
          httpOnly: true,
          secure:process.env.NODE_ENV === "production",
          sameSite : process.env.NODE_ENV === "production" ? "none" : "Strict"          
        })
         res.status(200).json({message:"Login successful",success:true})
      }catch(error){
        console.error("Error in sellerLogout",error)
         res.status(500).json({message:"Internal server error"})
      }
    }



      // export const isAuthSeller =async(req,res) =>{
      //   try{
      //     res.status(200).json({
      //       success:true,
      //     })
      //   }catch(error){
      //     console.error("Error in isAuthSeller",error);
      //     res.status(500).json({message:"Internal server error"})
      //   }
      // }
 

export const isAuthSeller = async (req, res) => {
  try {
    const token = req.cookies?.sellerToken;
    if (!token) {
      return res.status(401).json({ success: false });
    }

    jwt.verify(token, process.env.JWT_SECRET);
    res.status(200).json({ success: true });
  } catch {
    res.status(401).json({ success: false });
  }
};
