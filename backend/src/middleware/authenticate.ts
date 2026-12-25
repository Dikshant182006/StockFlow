import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const authenticate: RequestHandler = (req, res, next) => {
  const token = req.cookies?.stockflow_token;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Authentication Required"
    });
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return res.status(401).json({
      success: false,
      message: "Server Configuration Error"
    });
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (typeof decoded !== "object" || decoded === null || typeof decoded.userId !== "string") {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
    }

    req.userId = decoded.userId;
    next();

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: ""
    });
  }
};
