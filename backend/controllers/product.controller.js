import Product from "../models/product.model.js"
export const addProduct = async(req,res)=>{
  try {
    const { name,description,price,offerPrice,category} = req.body;
    const image = req.files?.map((file) => file.filename);

    if(
        !name||
        !description||
        !price||
        !offerPrice||
        !category||
        !image||
        image.length === 0
      ){
        return res.status(400).json({success:false,message:"All fields including images are required"})
      }
      await Product.create({
        name,
        description,
        price,
        offerPrice,
        category,
        image,
      });
      res.status(201).json({message: "Product added successfully",success: true });
    }catch(error){
      res.status(500).json({message: "server error",error:error.message});
    }
  }
export const getProducts = async(req,res)=>{
  try{
      const products = await Product.find({})
      res.status(200).json({ products, success:true});
  } catch(error){
    res.status(500).json({message:"Server error",error: error.message})
  }
}


export const getProductById = async(req,res)=>{
  try{
    const{id}=req.body
    const product = await Product.findById(id);
    if(!product){
      return res.status(404).json({message:"product not found",success:false  })
    }
    res.status(200).json({product,success: true})
  }catch(error){
    res.status(500).json({message:"server error",error:error.message})
  }
}


export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body; // ✅ EXACT MATCH

    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Stock updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};







