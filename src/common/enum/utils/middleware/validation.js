
import { signUpSchema } from "../../../../modules/user.service";

export const validation = (schema) => {
    return (req,res,next)  => {
        console.log(Object.keys(schema));

let errorResult = []
for (const key of Object.keys(schema)){
   const { error } = schema.validate(req.body, { abortEarly: false });

if (error) {
                errorResult.push(error.details);
            }
        }

        if (errorResult.length > 0) {
            return res.status(400).json({
                message: "validation error",
                error: errorResult
            });
        }

        next()
    }
};