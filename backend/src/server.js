import dotenv from "dotenv";
import connectDB from "../config/db.js";
import cors from "cors";
import app from "./app.js";

dotenv.config();
 const PORT = process.env.PORT || 5000;
 connectDB();
 
 app.use(cors({
   origin: "http://localhost:3000",
   credentials:true
 }));
 app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);

 });
 