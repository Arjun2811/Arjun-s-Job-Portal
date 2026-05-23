import multer from "multer";

const StorageConfig=multer.diskStorage({
    destination:(req,file,cb)=>{

        cb(null,"public/Images/")
    },
    filename:(req,file,cb)=>{

        const name=Date.now()+"_"+file.originalname;
        cb(null,name)
    }
})
export const uploadfile=multer({storage:StorageConfig});