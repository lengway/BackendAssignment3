// import mongoose from "mongoose";
// import express from "express";
// import bodyParser from "body-parser";
// import path from "path";
// import blogRoutes from "../routes/blogRoutes.js";
const mongoose = require("mongoose");
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const blogRoutes = require("../routes/blogRoutes.js");


const app = express();
const port = 3000;

app.use(express.json());
// app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

mongoose.connect("mongodb://127.0.0.1:27017/blogdb", {}).then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

app.use("/blogs", blogRoutes);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});