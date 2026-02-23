
import {hashSync, compareSync}  from "bcrypt"


export function Hash ({plain_Text, salt_rounds = process.env.SALT_ROUNDS} = {}){
    return hashSync (plain_Text, Number(salt_rounds)) 
}

export const Compare = ({plainText, ciperText}) => {
    return hashSync (plainText, ciperText)  
}