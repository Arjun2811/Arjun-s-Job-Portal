import { ExpressValidator, validationResult } from "express-validator";
import { body } from "express-validator";
import Job from "../Models/Job.Modal.js";


export const ApplicationValidator=async(req,res,next)=>{


const rules=[
    body('name').notEmpty().withMessage("Name can't be Empty"),
    body('email').isEmail().withMessage("This is not a correct email"),
    body('contact').isMobilePhone().withMessage("Enter a Valid contact number"),
    body('resume').custom((value,{req})=>{
        if(!req.file)
        {
            throw new Error("Resume is Required")
        }
        return true;
    })
]

await Promise.all((rules.map(rule=>rule.run(req))))

const error=validationResult(req)
if(!error.isEmpty())
{
const id=req.params.id
const job=Job.getJobbyID(id)

    return res.render("job-details",{errormessage:error.array()[0].msg,data:job,name:req.session.usersname})
}

next();

}