import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const TOKEN_SECRET = process.env.TOKEN_SECRET as string;

export const verifyAuthToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader) throw new Error("No authorization header");

    const token = authorizationHeader.split(" ")[1];
    if (!token) throw new Error("No token found");

    const decoded = jwt.verify(token, TOKEN_SECRET);
    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Access denied, invalid token" });
  }
};
