import { model, Schema } from "mongoose";
const userSchema=new Schema({
    email:{
        type:String, required:true
    },
    firstname:{
        type:String,required:true
    },
    lastname:{
type:String,required:true
    },
    contact:{
        type:Number,required:false
    },
    password:{
        type:String,required:false
    }

})
export const user= model("user",userSchema);