
export const auth=(req,res,next)=>{

if(req.session.usersname)
{
next();
}
else{
    res.redirect("/login");
}



}