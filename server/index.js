import express from 'express';
import cors from 'cors';
import * as dotenv from "dotenv";
import mongoose from 'mongoose';
import UserRouter from './routes/User.js'

dotenv.config();

const app= express();
app.use(cors());
app.use(express.json({limit:"50mb"}));
app.use(express.urlencoded({extended:true}));

app.use('/user',UserRouter)

//connect db
const connectDB = () => {
    mongoose.set("strictQuery", true);
    mongoose.connect(process.env.MONGODB_URL)
    .then((res)=>{console.log("Connected to mongodb")})
    .catch((err)=>{
        console.log(err);
    })
}

// error handler
app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "Something went wrong";
    return res.status(status).json({
      success: false,
      status,
      message,
    });
  });

app.get("/",async(req,res)=>{
    res.status(200).json({message:"Hello From backend"});
})


const startServer = async ()=>{
    try{
        connectDB();
   app.listen(8080, () => console.log("server listening at port 8080"))
    }
    catch(err){
        console.log(err)
    }

}

startServer();
