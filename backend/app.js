
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { SubjectReferenceImage } from "@google/genai";
//import aiRouter from "./route/aiRouter.js";
const app = express();

// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL,
       // "http://localhost:5173",
         credentials: true
    
}));

// Read JSON from request body
app.use(express.json());
app.use(cookieParser());
//app.use("/api/ai", aiRouter);
// Security headers
app.use(helmet());

// Student routes
app.use("/api/students", studentRouter);
app.get("/test-route", (req, res) => {
    res.json({
        message: "Correct app.js is running"
    });
});
// Simple API route
app.get("/api/student", (req, res) => {
    res.json({ message: "student api routes" });
});

// Error testing route
app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});

// Global error handler
app.use(errorHandler);

app.get("/health",(req,res)=>{
    res.status(200).json({
     success:true,
        message:"Health OK"   
    })
})

export default app;
