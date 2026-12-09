import { user} from "../models/user.js"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
export const createuser=async(req,res)=>{
    try {
      const{email,firstname,lastname,contact,password} =req.body

      
      
       const emailcheck= await user.findOne({email})


      if(emailcheck){
        return res.status(400).json({
          message:"email is aready registerd"
        
        })
      }

      const salt= await bcrypt.genSalt(10)
      const hashpassword = await bcrypt.hash(password,salt)


      const data= await user.create({
        email,
        firstname,
        lastname,
        contact,
        password:hashpassword
      })
      res.status(200).json({
        message:"user created sucessfully",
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

//  userlogin = async(req,res)=>{
//   try {
//     const {email,password} = req.body

//          const emailcheck= await user.findOne({email})


// const
//       if(!emailcheck){
//         return res.status(400).json({
//           message:"not registered register first"
        
//         })
//       }






//       const  checkpassword = await bcrypt.compare(password,emailcheck.password)



//       if(!checkpassword)
//         return res.status(400).json({
//       message:"email or password is incorrect"})


export const userlogin =async(req,res)=>{
  try {
    const {email,password}= req.body
    const userdb =  await user.findOne({email})
    
    if(!userdb){
      return res.status(400).json("user not registerd")
    }


    const comparepp  = await bcrypt.compare(password,userdb.password)

    if(!comparepp){
      return res.status(400).json("email or pp incorrect")
    }

    //taken create 


    const payload = {
      id:userdb._id,
      fullname:userdb.firstname
    }

    const token = await jwt.sign(payload,"rrr",{
      expiresIn:"1h"
    })


    res.cookie("token",token,{
       maxAge: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
    httpOnly: true,        
    })

    // 
    return res.status(200).json({
  message: "Login successful",
  user: {
    id: userdb._id,
    firstname: userdb.firstname,
    lastname: userdb.lastname,
    email: userdb.email
  }
});

    


  } catch (error) {
    console.log(error);
    
  
  }
}



export const fetchme = async (req, res) => {
  try {
    const userdb = await user.findById(req.user.id).select("-password");

    if (!userdb) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user: userdb
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};







    
//   } catch (error) {
//     console.log(error);
//         res.status(500).json({
//           message:"server error",
//           error:error
//         })
    
//   }

// }


export const pp=async(req,res)=>{
  try {
    
    res.status(200).json({
      message:"i am from profile"
    })

  } catch (error) {
    console.log(error);
    
  }
}

export const getuser=async(req,res)=>{
  try {
    const data =await user.find()
    res.status(200).json({
      user:data
    })

  } catch (error) {
    console.log(error);
    
  }
}


  export const deleteuser=async(req,res)=>{
    try {
      const {id}= req.params
      const data =await user.findByIdAndDelete(id)
      res.status(200).json({
        message:"user deleted successfully",
        user:data
      })
    } catch (error) {
      console.log(error)
    }
  
  }
  
export const updateuser=async(req,res)=>{
  try {
    const {id}= req.params
    const {email,firstname,lastname,contact}=req.body
    const data=await user.findByIdAndUpdate(id,{email,firstname,lastname,contact, password},{returnDocument:"after"})
    res.status(200).json({
      user:data
    })
  } catch (error) {
    console.log(error)
  }
}
export const users=async (req,res)=>{
  try {
    const {id}=req.params
    const data=await user.findById(id)
    res.status(200).json({
      user:data
    })
  } catch (error) {
    console.log(error)
  }
}
export const logout=async(req,res)=>{
  try {

    res.cookie("token","",{
    httpOnly: true,     

    })
    res.status(200).json({
      message:"you are logout"
    })

    
  } catch (error) {
   console.log(error);
    
  }
}