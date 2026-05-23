import RecruiterModel from "../Models/Recruiter.Model.js";
import Job from "../Models/Job.Modal.js";

export default class RecruiterController
{

    // When user Clicks on registration
    PostRecruiterRegistration(req,res)
    {
const {name,email,password}=req.body;

try{
    RecruiterModel.PostRegister(name,email,password);
}
catch(err)
{
    return res.render("landing-page",{errormessage:"Registration Unsuccessfull",})
}
return res.render("user-login",{errormessage:null});
    }


    GetRecruiterRegistration(req,res)
    {
res.render("user-register")
    }



    PostRecruiterLogin(req,res)
    {
        const{email,password}=req.body;

       const ans= RecruiterModel.RecruiterExists(email,password);
       if(ans==null)
       {
return res.render("user-login",{errormessage:"Email or password does not exist"})
       }

       else{
        req.session.usersname=ans.name;
        const jobs=Job.JobsByRecruiter(ans)
        res.render("list-all-jobs",{jobs:jobs, name:req.session.usersname})
       }
    }

    
    GetRecruiterLogin(req,res)
    {
        res.render("user-login",{errormessage:null})
    }


    getNewJob(req,res)
    {
        res.render("new-job",{name:req.session.usersname});
    }

    postNewJob(req,res)
    {

        const{job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,skills_required}=req.body;
        const logo=req.file.filename;
        Job.NewJob(job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,logo,skills_required);


        const ans=RecruiterModel.RecruiterDetails(req.session.usersname)
        const jobs=Job.JobsByRecruiter(ans)
        res.render("list-all-jobs",{jobs:jobs, name:req.session.usersname})
    }


DeleteJob(req,res)
{
    const id=req.params.id;
    Job.DelJob(id);
    res.sendStatus(200);
    // const ans=RecruiterModel.RecruiterDetails(req.session.usersname);
    // const jobs=Job.JobsByRecruiter(ans);
    // res.render("list-all-jobs",{jobs:jobs, name:req.session.usersname});
}

GetUpdateJob(req,res)
{
   const id= req.params.id;
   const job=Job.getJobbyID(id);
   res.render("update-job",{job:job,name:req.session.usersname});
}

PostUpdateJob(req,res)
{
const id=req.params.id;
const{job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,skills_required}=req.body;
const logo=req.file.filename;
Job.EditJob(id,job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,logo,skills_required);


const ans=RecruiterModel.RecruiterDetails(req.session.usersname)
const jobs=Job.JobsByRecruiter(ans)
res.render("list-all-jobs",{jobs:jobs, name:req.session.usersname})
}



getApplicants(req,res)
{
    const id=req.params.id;
    const jobfound=Job.getJobbyID(id);
    const Applicants=jobfound.applicants
    res.render("all-applicants",{allApplicants:Applicants,name:req.session.usersname});
}

getLogout(req,res)
{
req.session.destroy((err)=>{
if(err)
{
    console.log(err);
}
else{
    res.render("landing-page",{errormessage:null});
}
    })
}


}