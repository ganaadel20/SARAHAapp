import joi from "joi"


export const signUpSchema = {
    body: joi.object({
    userName: joi.string().min(20).max(40).required(),
    email: joi.string().required(),
    password: joi.string().min(20)
}).required()
}

export const signInSchema = joi.object({
    email: joi.string().required(),
    password: joi.string().min(20)
}).required();
 
query: joi.object({
    x: joi.number().min(20),
    }).required();
