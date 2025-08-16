import mongoose from "mongoose";


const connectDB = async() =>{
    try {
         const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`,
         {

         writeConcern :{w:"majority"} ,
         }
        );
        console.log(`\nMongoDB connected! DB HOST: ${connectionInstance.connection.host}`);

    } catch (error) {
        console.log("Failed to Connect to DataBase" ,error)
    }
}