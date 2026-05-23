async function DeleteProduct(id)
{
const ans=confirm("Are you sure you want to to delete")
if(ans)
{
    const response=await fetch(`/job/delete/${id}`,{method:"POST"})

    // ok is 200 status code
    if(response.ok)
    {

    // it calls the get request on "/jobs"
window.location.href="/jobs";
    }
}




}