
import mongoose from 'mongoose'

const bookschema = new mongoose.Schema({
    isbn: {type:String,required:true},
    name: {type:String,required:true},
    })

const bookModel = mongoose.models.book || mongoose.model("book",bookschema)

export default bookModel