import mongoose from "mongoose"

 export const dbconnect= async()=>{
    try {
        await mongoose.connect("mongodb+srv://aryalyakin63_db_user:yakin321@cluster0.ou9xovx.mongodb.net")
        console.log("db is connected successfully")
    } catch (error) {
        console.log(error);
        
    }
}