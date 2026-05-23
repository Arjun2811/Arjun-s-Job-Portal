import RecruiterModel from "./Recruiter.Model.js";
export default class Job
{

constructor(id,logo,job_designation,company_name,job_location,experience,salary,employees,skills_required,job_posted,job_category,applicants,number_of_openings,recruiterName)
{
    this.id=id
    this.logo=logo
    this.job_designation=job_designation;
    this.company_name =company_name;
    this.job_location=job_location;
    this.experience=experience;
    this.salary=salary;
    this.employees=employees
    this.skills_required=skills_required
    this.job_posted=job_posted;
    this.job_category=job_category;
    this.applicants=applicants;
    this.number_of_openings=number_of_openings;
    this.recruiterName=recruiterName;
}


static AllJobs()
{
    return jobs;
}

static getJobbyID(id)
{

let i=0;
while(i<jobs.length)
{
    if(jobs[i].id==id)
    {
        return jobs[i];
    }
    i++;
}

}

static UpdateApplicants(id,name,email,contact,resumeurl)
{
    const job=this.getJobbyID(id);
    job.applicants.push({
        name:name,
        email:email,
        contact:contact,
        resumePath:resumeurl
    })
  console.log(job.applicants);
  
}

static JobsByRecruiter(Recruiterdetails)
{
const ans=[];
let i=0;
while(i<jobs.length)
{
    if(Recruiterdetails.name==jobs[i].recruiterName)
    {
        ans.push(jobs[i]);
    }
    i++;
}
console.log(ans)
return ans;
}

static NewJob(job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,logo,skills_required)
{

    const newjob=new Job(jobs.length+1,logo,job_designation,company_name,job_location,experience,salary,employees,skills_required,new Date().toLocaleString(),job_category,[],number_of_openings,recruiterName);
    jobs.push(newjob);
console.log(newjob)

}
// Method for deleting a job
static DelJob(id)
{
let i=0;
while(i<jobs.length)
{

    if(jobs[i].id==id)
    {
jobs.splice(i,1);
    }
i++;

}

}

static EditJob(id,job_category,job_designation,job_location,company_name,recruiterName,company_founded,employees,salary,number_of_openings,experience,apply_by,logo,skills_required)
{
    const job=this.getJobbyID(id);
    job.job_category=job_category;
    job.job_designation=job_designation;
    job.job_location=job_location;
    job.company_name=company_name;
    job.recruiterName=recruiterName;
    job.company_founded=company_founded;
    job.employees=employees;
    job.salary=salary;
    job.number_of_openings=number_of_openings;
    job.experience=experience;
    job.apply_by=apply_by;
    job.logo=logo;
    job.skills_required=skills_required;
}

static SearchJobbyRecruiter(name,keyword)
{

    const searchedJob=[];
    const recruiterdetails=RecruiterModel.RecruiterDetails(name)
   const jobs=this.JobsByRecruiter(recruiterdetails);
   let i=0;
   while(i<jobs.length)
   {
    if(jobs[i].job_designation.includes(keyword))
    {
        searchedJob.push(jobs[i]);
        
    }
    i++;
   }
return searchedJob;
}

static SearchJobbyUser(keyword)
{
    const searchedJob=[];
  
   let i=0;
   while(i<jobs.length)
   {
    if(jobs[i].job_designation.includes(keyword))
    {
        searchedJob.push(jobs[i]);
        
    }
    i++;
   }
return searchedJob;
}



}


let jobs=[];
const job1=new Job(0,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxdfSgtW_egWkTdF6CMwVUUhvZdLkL_HtZmTdt0YJ2YF8Hh1SYBoUEWeA&s","Software Engineer","Adobe","Washington DC"," 5 years ","100000$",2500,["Node.js","Express.js","Gemini","LLM"],"05/11/2026","Tech",[],5,"ArjunSingh");
const job2=new Job(1,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQwAAACUCAMAAABREOc7AAAAtFBMVEX///8Ao/T/ugB+ugD4UQz/twAAn/Tn9P792NDh7dBssQD+7Oj4SwB4twD6eFaVxVT+3tYxr/X/wzFTr/VVt/b/yVX/wlOPyvj/1o/5bFP5fFfw9uf4LwD/9+edyVXV1dWCgoK8vLzz8/OLi4t6enqoqKjp6elycnLg4ODIyMixsbGfn5+Xl5dqamrq89z4WEb5bEGUxUeDvEb4PwD6i3z7lXqw03xlvvf/0Gil0fn/36VfX19xuaaYAAAD30lEQVR4nO3ba5fUNADG8SLIRRdYuYgImnvaNCmKKAj7/b+XuUxnHs7gm7Cc7sx5fm/opD1l8t827b7YYaBrd3m/1+V6ijcPer3ZcuZf8MfrXn/+2M7w6u0Pvf7adu5HXl7c6XPx6xrj99udHj7edu5HGAMwBmAMwBiAMQBjAMYAjAEYAzAGYAzAGIAxAGMAxgCMARgDMAZgDMAYgDEAYwDGAIwBGAMwBmAMwBiAMQBjAMYAjAEYAzAGYAzAGIAxAGMAxgCMARgDMAZgDMAYgDEAYwDGAIwBGAMwBmAMwBiAMQBjgJfvLvq8e7SP8bDXTYvx96Ne/6wx3j/u9X7buR+57Lee4nz+/JuIiIiu1Yefen24187w279Pej3fdu5Hnt7t9WyN8fz7Xj9vO/cjT291whjf9bl5Me4yxh5jAMYAjAEYAzAGYAzAGIAxAN9AAa8MwBiAMQBjAMYAjAEYAzAGYAzAGIAxAGMAxgD8rRXwygCMARgDMAZgDMAYgDEAYwDGAIwBGAMwBmAMwBiAMQBjAMYAjAEYAzAGYAzAGIAxAGMAxgCMARgDMAZgDMAYgH/XCj6+6PVxjfHpl16ftp07ERGdFK23/gZfxyvx+fZkVOeUJjMu0zV9rW0IK9cJaLe4YQhL6ovhk1STHrQ63SBCjmG3qUc7l386zzTJeiK9zNfyxbYgpE2+barPYmi9WwH0uhbsR768KaTKW1qPc3fPrQkTZVs1tEwp3yY+1o8iWRnLBR/iNNsx7w55xLVbQCQp22F1tBynZyNNUnpO1qS40WS+lpAhxvqTFFbUGKZc7WqJQaVy4SuZospXzDy6MlIShMWFUBtqJ8voInIVJ6MKQ1A2KbXtnLoJKYKtP2+TtFljTFf1himZ1FjXgGlRdcTke8qasunyccGWctrIYb9mDOMprxnCmzJPv4RDjDjWnV6UGHVJibKOBCtKjHVdie3JI5ZwWEBPO8bgZJ6Ss/oQQ6b9AcrWGLatAzVcGJMK0/qpKAHOJIYoP+7yEDjEOCyBuxijq590mnM44Yw1yufXrN1juew9kxhDSkO48hDDmP0B65XRrpWpXQvaC5Wfwz61t9X6bnEuMcLoy41xiOGWutMHvcaot1I5Mh9eB7TL7yeurR6ijJ5LDG3MKDCGXsp9ok3cx/D1xdKnXEDLue0s62l9xtTHy/5pkv7v/7rxaoz8ElEeH3V+bU7hSs7Oln1ze5rkEVNGyroZl5Q361N1HsvoUg6ZbFtN4yJPNcc018eCq+8Lc7ko6sDg5/w+WeYo3O456p1JYffmHU2aW6Mpj6rd/t3vvyG6b/Rl/wPWpVBoxqQ/7gAAAABJRU5ErkJggg==","Lead Software Engineer","Microsoft","California"," 10 years ","120000$",3000,["React.js","Framer-Motion","Angular","LLM"],"05/09/2026","Tech",[],10,"Sanya batra");

jobs.push(job1);
jobs.push(job2);