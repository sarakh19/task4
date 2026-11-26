import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

// Runs when no route matched the request (for example GET /authors).
export function notFound(req: Request, res: Response, next: NextFunction): void {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}
