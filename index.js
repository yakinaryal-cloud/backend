import express from 'express'
import { dbconnect } from './config/db.js'
import { createuser, deleteuser, fetchme, getuser, logout, pp, updateuser, userlogin, users } from './controllers/user.controller.js'
import cors from 'cors'
import dns from "dns"
import { isAuthenticated } from './middlewares/isAuthenticated.js'
import cookieParser from "cookie-parser"
import { createpost, deletepost, getpost, updatepost} from './controllers/post.js'


const app = express()
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(cookieParser())
dbconnect ()
dns.setServers(["8.8.8.8"])
app.get('/', (req, res) => {
  res.send('Hello World')
})

app.post('/create',createuser)
app.get('/pp',isAuthenticated,pp)
app.get('/getuser',getuser)
app.put('/updateuser/:id',isAuthenticated,updateuser)
app.delete('/deleteuser/:id',deleteuser)
app.get('/users/:id',users)
app.post("/userlogin",userlogin)
app.post("/logout",isAuthenticated,logout)
app.get("/me",isAuthenticated,fetchme)

//post routes//

app.put("/post",isAuthenticated,updatepost)
app.delete("/deletepost", isAuthenticated,deletepost)
app.post("/createpost", createpost)
app.get("/getpost",getpost)
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})