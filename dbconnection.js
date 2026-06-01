import mongoose from "mongoose";

const dbconnection = async () => {
     try {
        await mongoose.connect(process.env.MONGO_URI,{
            dbName: "bookbazar"
     });
        console.log("DataBase connected");
        
     } catch (error) {
        console.log("while error in code " , error);
        
     }
}


export default dbconnection;