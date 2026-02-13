import express from "express";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import notFound from "./middleware/notFound.js";
import globalErrorHandler from "./middleware/globalErrorHandler.js";
import morgan from "morgan";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
const app = express();

app.use(cors());

app.use(morgan('dev'));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users",userRoutes);
app.use("/tasks",taskRoutes);

app.use(notFound);
app.use(globalErrorHandler);


export default app;
