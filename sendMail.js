import { text } from "express";
import nodemailer from "nodemailer";


export async function sendmail(email)
{
const transporter=nodemailer.createTransport({


service:"gmail",
auth:{
    user:"as9048843@gmail.com",
    pass:"gnir ujus cwzu erjx"
}
});

const mailoptions={
from:"as9048843@gmail.com",
to:`${email}`,
subject:"Application Submitted",
text:"Thankyou for submitting the Application"
}

try{
   const result=await transporter.sendMail(mailoptions);
   console.log("Email sent successfully")
}
catch(err)
{
    console.log(err);
}
}