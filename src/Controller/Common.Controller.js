export default class CommonController{


getLanding(req,res)
{
    if(req.session.usersname)
    {
res.render("landing-page",{errormessage:null,name:req.session.usersname});
}
else{
    res.render("landing-page",{errormessage:null});
}

}
}