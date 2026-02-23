import express from "express";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import router from "./routes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/", router);

mongoose.connect("mongodb+srv://agarwalpranjal2006_db_user:g1ZLQCZqmP5URT0Z@cluster0.pxycmjt.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});