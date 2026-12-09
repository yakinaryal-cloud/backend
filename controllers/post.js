import { post } from "../models/post.model.js";

export const createpost=async(req,res)=>{

try {
    const{like,comment,share,caption,image}=req.body


const data= await post.create({
        like,
        comment,
        share,
        caption,
        image
      })
      res.status(200).json({
        message:"post created sucessfully",
        user:data
      })
    } catch (error) {
        console.log(error);
        res.status(500).json({
          message:"server error",
          error:error
        })
    }




} 




     export const getpost=async(req,res)=>{
        try {
          const data =await post.find()
          res.status(200).json({
            user:data
          })
      
        } catch (error) {
          console.log(error);
          
        }
      }

      export const deletepost=async(req,res)=>{
          try {
            const {id}= req.params
            const data =await post.findByIdAndDelete(id)
            res.status(200).json({
              message:"post deleted successfully",
              user:data
            })
          } catch (error) {
            console.log(error)
          }
        
        }
        
      export  const updatepost=async(req,res)=>{
          try {
            const {id}= req.params
            const {like,comment,share,caption,image}=req.body
            const data=await user.findByIdAndUpdate(id,{like,comment,share,caption,image },{returnDocument:"after"})
            res.status(200).json({
              user:data
            })
          } catch (error) {
            console.log(error)
          }
        }