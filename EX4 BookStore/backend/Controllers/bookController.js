import bookModel from "../Models/bookModel.js";  
const addbook= async(req,res)=>{
    const{isbn,name}=req.body;
    try {
        const bookExist = await bookModel.findOne({isbn});
        if (bookExist){
            return res.json({success:false,message:"Book ALready Exist with the same ISBN number"});
        }
        const newBook = new bookModel({
            isbn:isbn,
            name:name
        })
        const boook = await newBook.save()
        return res.json({success:true, message:"Book Addedd SUccessfully"});
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
        
    }
}
const listBook =async(req,res)=>{
    try {
        const books= await bookModel.find()

        if(!books){
            return res.json({success:false,message:"No Book Found!"});
        }
        return res.json({success:true,data:books});
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}
export {addbook,listBook}