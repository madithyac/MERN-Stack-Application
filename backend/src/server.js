import express from "express";
import notesRoutes from "./routes/noteRoutes.js"

//const express = require("express");

const app = express();

app.use("/api/notes", notesRoutes)

app.listen(5001, () => {
    console.log("Server started on PORT:5001");
});