import { text } from "express";
import nodemailer from "nodemailer";


export async function sendmail(email)
{
const transporter=nodemailer.createTransport({


service:"gmail",
auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
}


});

const mailoptions={
from:process.env.GMAIL_USER,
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