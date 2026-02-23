import mongoose  from "mongoose";

const checkConnectionDB = async ()=> {
    await mongoose.connect(process.env.DB_URL,{serverSelectionTimeoutMS:5000}) 
        .then(()=> {
          console.log(`DB Connected Successfullyyy..`);
})
     .catch((error) =>{
           console.log(error, "DB unsuccessfully connected");

     })
}
export default checkConnectionDB