import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/AppError";

// Centralized error-handling middleware.
// Express recognizes it as an error handler because it has FOUR parameters.
// Every error in the app ends up here, so all error responses look the same.
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // 1) Zod validation errors -> 400 Bad Request
  if (err instanceof ZodError) {
    res.status(400).json({
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
      })),
    });
    return;
  }

  // 2) Our own errors (for example "Book not found") -> their own status code
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  // 3) Invalid JSON in the request body (thrown by express.json()) -> 400
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ message: "Invalid JSON in request body" });
    return;
  }

  // 4) Anything else is an unexpected bug -> 500 Internal Server Error
  console.error("Unexpected error:", err);
  res.status(500).json({ message: "Internal server error" });
}
