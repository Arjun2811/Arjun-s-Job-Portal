import 'dotenv/config';
import server from "./index.js";

server.listen(3400,()=>{
    console.log("Server is listening at 3400")
})