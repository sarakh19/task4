import express from "express";
import bookRoutes from "./routes/book.routes";
import { notFound } from "./middleware/notFound";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

// Parse JSON request bodies so req.body becomes a JavaScript object.
app.use(express.json());

// Simple health-check route to confirm the server is running.
app.get("/", (req, res) => {
  res.status(200).json({ message: "Book Management API is running" });
});

// All book routes start with /books
app.use("/books", bookRoutes);

// Unknown routes -> 404 (must come after all routes)
app.use(notFound);

// Error handler must be registered LAST
app.use(errorHandler);

export default app;
