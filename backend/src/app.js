import express from "express";
import dotenv from "dotenv"

dotenv.config({
     path:"./.env"
});
export const app = express();
app.use(express.json());

app.use("/test",(req,res)=> {
   res.status(200).send("hello world")
})