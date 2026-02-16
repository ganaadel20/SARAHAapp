import { ProviderEnum } from "../common/enum/utils/user.enum";
import * as db_service from "../DB/models/db.service";
import userModel from "../DB/models/user.model.js";

const asyncHandler =(fn) => { 
    return (req, res,  next ) => {
        fn(req, res, next).catch((error)=> {
            //res.status(400).json({msg: error.message})
            next(error)
        })
}
}


export const signIn = async (req, res, next)=> {
    const {email, password }= req.body
}
    
    userModel.updateOne({},{},{runValidators})
    const user = await db_service.findOne({
        model:userModel,
        filter: { email, provider:ProviderEnum.system}
    });


    if (!user){
        return res.status(409).json({message:"user not found"})
    }
    if (password !== user.password) {
        return res.status(409).json({message:"invalid password"})
    }
    res.status(201).json({ message: "done", user})