import { Request, Response } from "express";
import * as bookService from "../services/book.service";
import {
  bookIdParamSchema,
  createBookSchema,
  updateBookSchema,
} from "../schemas/book.schema";
import { AppError } from "../utils/AppError";

// Controllers handle HTTP: they read the request, validate it with Zod,
// call the service, and send the response with the right status code.
// If Zod validation fails, .parse() throws a ZodError. Express 5 passes
// thrown errors to the error-handling middleware automatically.

// GET /books
export function getAllBooks(req: Request, res: Response): void {
  const books = bookService.getAllBooks();
  res.status(200).json(books);
}

// GET /books/:id
export function getBookById(req: Request, res: Response): void {
  const { id } = bookIdParamSchema.parse(req.params);

  const book = bookService.getBookById(id);
  if (!book) {
    throw new AppError(`Book with id ${id} not found`, 404);
  }

  res.status(200).json(book);
}

// POST /books
export function createBook(req: Request, res: Response): void {
  const data = createBookSchema.parse(req.body);

  const newBook = bookService.createBook(data);
  res.status(201).json(newBook);
}

// PATCH /books/:id
export function updateBook(req: Request, res: Response): void {
  const { id } = bookIdParamSchema.parse(req.params);
  const data = updateBookSchema.parse(req.body);

  const updatedBook = bookService.updateBook(id, data);
  if (!updatedBook) {
    throw new AppError(`Book with id ${id} not found`, 404);
  }

  res.status(200).json(updatedBook);
}

// DELETE /books/:id
export function deleteBook(req: Request, res: Response): void {
  const { id } = bookIdParamSchema.parse(req.params);

  const deleted = bookService.deleteBook(id);
  if (!deleted) {
    throw new AppError(`Book with id ${id} not found`, 404);
  }

  // 204 No Content: success, but nothing to send back.
  res.status(204).send();
}
