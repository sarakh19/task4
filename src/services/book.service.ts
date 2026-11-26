import { Book } from "../models/book.model";
import { CreateBookInput, UpdateBookInput } from "../schemas/book.schema";

// In-memory storage: a plain TypeScript array.
// All data is lost when the server stops or restarts.
let books: Book[] = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", genre: "Programming", available: true },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt and David Thomas", genre: "Programming", available: false },
  { id: 3, title: "Atomic Habits", author: "James Clear", genre: "Self-help", available: true },
];

// The next id to use when a new book is created.
let nextId = 4;

// The service contains the business logic and talks to the data.
// It knows nothing about HTTP (no req, no res, no status codes).

export function getAllBooks(): Book[] {
  return books;
}

export function getBookById(id: number): Book | undefined {
  return books.find((book) => book.id === id);
}

export function createBook(data: CreateBookInput): Book {
  const newBook: Book = {
    id: nextId,
    title: data.title,
    author: data.author,
    genre: data.genre,
    available: data.available,
  };
  nextId++;
  books.push(newBook);
  return newBook;
}

export function updateBook(id: number, data: UpdateBookInput): Book | undefined {
  const book = getBookById(id);
  if (!book) {
    return undefined;
  }

  // Only change the fields that were actually sent (partial update).
  if (data.title !== undefined) book.title = data.title;
  if (data.author !== undefined) book.author = data.author;
  if (data.genre !== undefined) book.genre = data.genre;
  if (data.available !== undefined) book.available = data.available;

  return book;
}

export function deleteBook(id: number): boolean {
  const lengthBefore = books.length;
  books = books.filter((book) => book.id !== id);
  return books.length < lengthBefore;
}
