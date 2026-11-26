import { Router } from "express";
import * as bookController from "../controllers/book.controller";

// Routes only connect a URL + HTTP method to a controller function.
const router = Router();

router.get("/", bookController.getAllBooks);
router.get("/:id", bookController.getBookById);
router.post("/", bookController.createBook);
router.patch("/:id", bookController.updateBook);
router.delete("/:id", bookController.deleteBook);

export default router;
