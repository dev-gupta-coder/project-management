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

//import the route
import authRoute from "./routes/auth.routes.js"
import healthCheckRouter from "./routes/healthCheck.route.js"

app.use("/api/v1/healthcheck" , healthCheckRouter);
app.use('/api/v1/auth', authRoute);

app.get("/", (req, res)=>{
    res.send("app is working ");
})
export default app
