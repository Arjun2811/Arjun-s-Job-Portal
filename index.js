import express from "express";
import path from "path";
import ejs from "ejs";
import CommonController from "./src/Controller/Common.Controller.js";
import expressEjsLayouts from "express-ejs-layouts";
import UserController from "./src/Controller/User.Controller.js";
import { uploadfile } from "./src/Middlewares/File_upload.Middleware.js";
import RecruiterController from "./src/Controller/Recruiter.controller.js";
import session from "express-session";
import { auth } from "./src/Middlewares/Auth.Middleware.js";
import { lastvisit } from "./src/Middlewares/LastVisit.Middleware.js";
import cookieParser from "cookie-parser";
import { RecruiterValidation } from "./src/Middlewares/RecruiterValidation.Middleware.js";
import { ApplicationValidator } from "./src/Middlewares/ApplicantValidation.Middleware.js";
import 'dotenv/config';

const server=express();


server.set("view engine","ejs");
server.set("views",path.join(path.resolve(),"src","views"));
server.set("layout","layouts/layout")
server.use(expressEjsLayouts);
server.use(express.static(path.join(path.resolve(),"src","views")));
server.use(express.static(path.join(path.resolve(),"public","Images")));
server.use(express.static(path.join(path.resolve(),"public")));

server.use(express.urlencoded({extended:true}))
server.use(
    session({
        secret:"ArjunSecretkey",
        resave:false,
        saveUninitialized:true,
        cookie:{secure:false}
    })
)
server.use(cookieParser());
server.use(lastvisit)


const commoncontroller=new CommonController();
const usercontroller=new UserController();
const recruitercontroller=new RecruiterController()

// common landing page for recruiter and user
server.get("/",commoncontroller.getLanding);

// when user clicks on jobs
server.get("/jobs",usercontroller.getJobs);

// by click on view details of a job by a user
server.get("/job/:id",usercontroller.getparticularJob)

// by click on apply button of a job by a user
server.post("/apply/:id",uploadfile.single("resume"),ApplicationValidator,usercontroller.postApplyjob)


server.post("/search",usercontroller.searchjob);


// Recruiter calls

// when recruiter clicks on register button
server.post("/register",RecruiterValidation,recruitercontroller.PostRecruiterRegistration);
server.get("/register",recruitercontroller.GetRecruiterRegistration);


server.post("/login",recruitercontroller.PostRecruiterLogin)
server.get("/login",recruitercontroller.GetRecruiterLogin);

// posting a new job
server.get("/postjob",auth,recruitercontroller.getNewJob);
server.post("/job",auth,uploadfile.single("logo"),recruitercontroller.postNewJob);



// Deleting a job
server.post("/job/delete/:id",auth,recruitercontroller.DeleteJob);



// Updating a job

server.get("/job/update/:id",auth,recruitercontroller.GetUpdateJob);

server.post("/job/update/:id",auth,uploadfile.single("logo"),recruitercontroller.PostUpdateJob);


// Clicking on Applicants
server.get("/job/applicants/:id",auth,recruitercontroller.getApplicants)




server.get("/logout",recruitercontroller.getLogout);

export default server;


