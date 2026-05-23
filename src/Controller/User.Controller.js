import Job from "../Models/Job.Modal.js";
import RecruiterModel from "../Models/Recruiter.Model.js";
import { sendmail } from "../../sendMail.js";
export default class UserController{


// the calls that can be made by recruiter and user both are here.And also the calls which will be only made by user



getJobs(req,res)
{
// if call is made by recruiter
if(req.session.usersname)
{
     const ans= RecruiterModel.RecruiterDetails(req.session.usersname);
    const jobs=Job.JobsByRecruiter(ans)
    res.render("list-all-jobs",{jobs:jobs,name:req.session.usersname});
}

// if call is made by user
else{
const jobs=Job.AllJobs();
    res.render("list-all-jobs",{jobs:jobs});
}
}

// clicking on view details
getparticularJob(req,res)
{
    const id=req.params.id;
const data=Job.getJobbyID(id);

// if recruiter clicks on view button on a job
if(req.session.usersname)
{

    return res.render("job-details",{data,name:req.session.usersname})
}
// if user clicks on view button on a job
else{
   return  res.render("job-details",{data})
}

}

// Clicking on Apply
postApplyjob(req,res)
{  const id= req.params.id;
   const{name,email,contact}=req.body;
const resumeurl =req.file.filename;

   try{
    Job.UpdateApplicants(id,name,email,contact,resumeurl);
    sendmail(email);

   }
   catch(err)
   {
    console.log("Not Applied error");
    return;
   }

const jobs=Job.AllJobs();
    res.render("list-all-jobs",{jobs:jobs});
   
}

searchjob(req,res)
{
    const keyword=req.body.search
    if(req.session.usersname)
    {
        const jobs=Job.SearchJobbyRecruiter(req.session.usersname,keyword)
        return res.render("list-all-jobs",{jobs:jobs,name:req.session.usersname});
    }
    else{
const jobs=Job.SearchJobbyUser(keyword);
return res.render("list-all-jobs",{jobs:jobs});
    }
}




}
