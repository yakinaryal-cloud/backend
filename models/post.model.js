import { model, Schema } from "mongoose";
const postSchema=new Schema({

    like:{
        type:String,required:false
    },
    comment:{
        type:String,required:true
    },

    share:{
        type:Number,required:true
    },
    caption:{
        type:String,required:false
    },
    image:{
        type:String,required:true
    }
})
export const post=model("post", postSchema);
 
     