import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import passport from "passport";

import authRouter from "./routes/auth.routes.js";

import "./config/passport.js";
// Express application create kar rahe hain

dotenv.config();

const app = express();

// Server ka port
const PORT  = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Social Login App!");
});

app.use("/auth", authRouter);
// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});