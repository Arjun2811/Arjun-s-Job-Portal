export default class RecruiterModel{

constructor(name,email,password)
{

    this.name=name;
    this.email=email;
    this.password=password;
}




static PostRegister(name,email,password)
{
const recruiter=new RecruiterModel(name,email,password);
recruiters.push(recruiter);
console.log(recruiters);
}


static RecruiterExists(email,password)
{
    let i=0;
    while(i<recruiters.length)
    {
        if(recruiters[i].email==email&&recruiters[i].password==password)
        {
            return recruiters[i];
        }
        i++;
    }
    return null;
}


static RecruiterDetails(name)
{
    let i=0;
    while(i<recruiters.length)
    {
    if(name==recruiters[i].name)
    {
    return recruiters[i];
    }
        i++;
    }
}


}
const recruiters=[];