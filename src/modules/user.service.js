import { ProviderEnum } from "../common/enum/utils/user.enum";
import * as db_service from "../DB/models/db.service";
import {successResponse} from "../common/utils/response.succsess.js";
import userModel from "../DB/models/user.model.js";
import { decrypt } from "../common/enum/utils/security/encrypt.security.js";
import { encrypt } from "../common/enum/utils/security/encrypt.security.js";
import {hashSync, compareSync} from "bcrypt"
import jwt from "jsonwebtoken"
import {v4 as uuidv4} from "uuid"
import { GenerateToken, VerifyToken } from "../common/enum/utils/token.service.js";
import {OAuth2Client} from 'google-auth-library';
import express from "express";
import { Hash, Compare } from "../common/enum/utils/security/encrypt.security.js";
import joi from "joi"


const app = express();
const port= 3000;


export const signUp = async (req, res, next)=> {
    const {userName, email, password, age ,gender,cPassword,phone}= req.body
}

// const { error } = signUpSchema.validate(req.body, {abortEarly : false});

// if (error) {
//     console.log(error);

//     return res.status(400).json({message: "validation error", error})
//    // throw new Error(error.message);
// }
   
// }
//     if (password !== cPassword) {
//         throw new Error("invalid password", { cause: 400 });
//     }


//     if (await db_service.findOne({model:userModel,filter: { email} }))
//         {
//     throw new Error ("email is already exist", { cause:409 });
//     }

//     const user = await db_service.create({ 
//         model:userModel, 
//         data: {userName, 
//                 email,
//                 password: Hash({plainText : password, salt_roundes: +process.env.SALT_ROUNDS}),
//                 gender,
//                 phone:encrypt(phone) }})

//     successResponse({res,status: 201, message: "success signup", data: user });


export const signUpWithGmail = async (req, res, next) => {

    const { idToken } = req.body;
    console.log(idToken);
    const client = new OAuth2Client();

    const ticket = await client.verifyIdToken({
        idToken,
        audience: "47772656286-trtd6oo7rcl3utdt9sie1542r711c3uq.apps.googleusercontent.com"
    });

    const payload = ticket.getPayload();
    console.log(payload);
    const {email, email_verified, name, picture}= payload

let user = await db_service.findOne({
    model: userModel,
    filter: { email }
});
   };

if (!user) {
    user = await db_service.create({
        model: userModel,
        data: {
            email,
            confirmed: email_verified,
            userName: name,
            profilePicture: picture,
            provider: ProviderEnum.google
        }
    });
}

    //res.status(201).json({message: "done", user})

//const asyncHandler =(fn) => { 
  //  return (req, res,  next ) => {
    //    fn(req, res, next).catch((error)=> {
      //      //res.status(400).json({msg: error.message})
        //    next(error)    })}}


export const signIn = async (req, res, next)=> {
    const {email, password }= req.body


    const user = await db_service.findOne({
      model:userModel,
    filter: { email, provider:ProviderEnum.system}
});
}

    if (!user){
         throw new Error ("user not found");
        //return res.status(409).json({message:"user not found"})
    }
       // return res.status(409).json({message:"invalid password"})};
    //res.status(201).json({ message: "done", user})
//const user = await db_service.create({
  //      model: userModel,
    //    data: { userName, email, password, gender, phone:encrypt(phone)}
//if (password !== user.password) {
  //      throw new Error("invalid password", { cause: 400 });
    //}


if (!Compare ({plainText:password, ciperText: user.password})) {
        throw new Error("invalid password", { cause: 400 });
    }


    const access_token = GenerateToken({ 
        payload: {id: user._id , email : user.email},
        secret_key: process.env.SECRET_KEY,
        options:{
        expiresIn : 6,
        //issuer: "http://localhost:3000",
        //audience: "http://localhost:4000",
        //notBefore: 6 * 60,
        //jwtid: uuidv4()
        }
})
  

    successResponse ({ res,status: 201, message: "success signup", data: {access_token} })


export const getProfile = async (req, res, next)=> {
    //const {id}= req.params
    
    const {authorization} = req.headers
    const decoded = VerifyToken({token: authorization,secret_key:  "gana"})
       // ignoreExpiration : true 
    

    const user = await db_service.findById({
        model: userModel, id: decoded.id, select: "-password"
    });

    if (!user) {
        throw new Error("user not exist", { cause: 400 });
    }

    successResponse({
        res,
        message: "success signin",
        data: user
    });
};


    const user = await db_service.findOne({
      model:userModel,
    filter: {_id :id}});
    

    if (!user){
         throw new Error ("user not found");
    }


    const match=compareSync(password, user.password)
    if (!match) {
        throw new Error("invalid password", { cause: 400 });
    }

successResponse({res,status: 201, message: "donee", data:{decoded} })

