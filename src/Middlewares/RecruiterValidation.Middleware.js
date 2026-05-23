import { ExpressValidator } from "express-validator";
import { body } from "express-validator";
import { validationResult } from "express-validator";

export const  RecruiterValidation= async(req,res,next)=>{

    const rules=[

        body('name').notEmpty().withMessage("Name can't be empty"),
        body('email').isEmail().withMessage("Its not a email"),
        body('password').isStrongPassword().withMessage("Password must have uppercase,number and symbol")
    ]

    await Promise.all(rules.map(rule=>rule.run(req)))

const error=validationResult(req);

if(!error.isEmpty())
{
    console.log(error.array()[0].msg);
    
return res.render("user-register",{
    errormessage:error.array()[0].msg
})

}
next();
}