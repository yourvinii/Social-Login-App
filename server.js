import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
// Express application create kar rahe hain

dotenv.config();

const app = express();

// Server ka port
const PORT  = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Social Login App!");
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});