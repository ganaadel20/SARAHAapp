
import { VerifyToken } from "../utils/token.service.js";
import * as db_service from "../../"DB/db_service.service.js
import userModel from "../../../../DB/models/user.model.js"; 

export const authentication = (req, res, next) => {

    const { authorization } = req.headers;

    if (!authorization) {
        throw new Error("token not exist");
    }

    const [prefix, token] = authorization.split(" "); // [bearer, token]

if (prefix !== "bearer") {
    throw new Error("invalid token prefix");
}


    const decoded = VerifyToken({  token: authorization, secret_key: "gana"
    });

    if (!decoded || !decoded?.id) {
        throw new Error("Invalid token");
    }
    const user = await db_service.findById({model : userModel, id : decoded.id, select: "-password"})
          if (!user){
            throw new error ("user not exist ", {cause 400});
          }
        req.user = user
    next();
};