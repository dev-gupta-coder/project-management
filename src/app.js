import express from 'express'
import cors from "cors";
const app = express();

//basic config
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended: true , limit: "16kb"}))
app.use(express.static("public"));

//cors config
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5172"
}))
app.use(cookieParser());

//import the route
import authRoute from "./routes/auth.routes.js"
import healthCheckRouter from "./routes/healthCheck.route.js"

app.use("/api/v1/healthcheck" , healthCheckRouter);
app.use('/api/v1/auth', authRoute);
app.get("/", (req, res)=>{
    res.send("app is working ");
})
export default app

//by gemini 
// Add this to the end of src/app.js
import { ApiError } from "./utils/api-error.js";
import cookieParser from 'cookie-parser';

app.use((err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      message: err.message,
      success: false,
      errors: err.errors,
    });
  }
  console.error(err); // This prints the error to your terminal

  // For any other unexpected errors
  console.error(err); // This will log the error to your terminal
  return res.status(500).json({
    message: "Internal Server Error",
    success: false,
  });
});