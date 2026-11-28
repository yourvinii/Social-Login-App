import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const signToken = (payload, time) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: time,
  });
};


export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};