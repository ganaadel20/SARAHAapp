
import express from "express";
import checkConnectionDB from "./DB/connectionDB.js";
import userRouter from "./modules/users/user.controller.js";
import cors from "cors"
import { PORT } from "./config.service.js";
const app = express();
const port =PORT

const bootstrap=()=>{

    app.use()
    app.use(corse(),express.json())

    app.get("/",(req, res, next)=> {
       res.status(200).json({message:`Welcome to SARAHA App....👍`}) })

    checkConnectionDB()

    app.use("{/*demo}",(req, res, next) => {
        throw new Error(`Url ${req.originalURL} not found...`),{cause: 404};

    })
   
    app.use("/users",userRouter)

    //app.use("{/demo" , (req, res, next) => {
      //  res.status(404).json({message:`URL ${req.originalURL} not found...`}) })

    //app.use((err,req, res, next) => {
        //console.log(err.stack)
       // res.status(500).send('something broken')
    app.use((err,req, res, next) => {
        console.log(err.stack)
        res.status(err.cause||500).json({message: err.message, stack: err.stack, error: err})
    })


    app.listen(port,()=>(

        console.log(`server is running on port ${port}....❤️`)
    ))
}

    export default bootstrap



