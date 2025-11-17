require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

// Routes
const indexRouter = require("./routes/index");
const userRouter = require("./routes/users");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/users", userRouter);

module.exports = app;
