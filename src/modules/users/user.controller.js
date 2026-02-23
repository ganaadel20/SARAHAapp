import { Router } from "express";
import * as US from "./user,service.js"
import { authentication } from "../../common/enum/utils/middleware/authentication.js";
import { authorization } from "../../common/enum/utils/middleware/authorization.js";
import { RoleEnum } from "../../common/enum/utils/user.enum.js";
import { validation } from "../../common/enum/utils/middleware/validation.js";
import joi from "joi"
import { signUpSchema } from "../user.validation.js"; 
import { validation } from "../../common/enum/utils/middleware/validation.js";


const userRouter= Router()

// export const signUpSchema = joi.object({
//     userName: joi.string().min(20).max(40).required(),
//     email: joi.string().required(),
//     password: joi.string().min(20)
// }).required()

// export const signInSchema = joi.object({
//     email: joi.string().required(),
//     password: joi.string().min(20)
// }).required();


userRouter.post("/signup", validation(UV.signUpSchema), US.signUp);
userRouter.post("/signup/gmail", US.signUpWithGmail);
userRouter.post("/signin", validation(US.signInSchema), US.signIn);
userRouter.get("/profile", authentication, US.getProfile);



export default userRouter;