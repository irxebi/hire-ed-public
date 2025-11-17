require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

const cors = require('cors');


// Routes
const indexRouter = require("./routes/index");
const userRouter = require("./routes/users");
const jobRouter = require("./routes/jobs");

// Middlewares

app.use(cors({
    origin: "http://localhost:8000", // frontend 
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/users", userRouter);
app.use("/jobs", jobRouter);

module.exports = app;
