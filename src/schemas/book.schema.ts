import { z } from "zod";

// Reusable rule: a required, non-empty text field (spaces are trimmed first).
const requiredText = (fieldName: string) =>
  z
    .string({
      // If the field is missing, say "is required"; otherwise it has the wrong type.
      error: (issue) =>
        issue.input === undefined
          ? `${fieldName} is required`
          : `${fieldName} must be a string`,
    })
    .trim()
    .min(1, { error: `${fieldName} is required` })
    .max(200, { error: `${fieldName} must be at most 200 characters` });

// Friendly message when the body is missing or is not a JSON object.
// Returning undefined keeps Zod's default message for other problems (like unknown fields).
const bodyOptions = {
  error: (issue: { code?: string }) =>
    issue.code === "invalid_type" ? "Request body must be a JSON object" : undefined,
};

// Schema for POST /books
// title, author and genre are required. "available" is optional and defaults to true.
// strictObject rejects unknown fields (for example a client trying to send "id").
export const createBookSchema = z.strictObject({
  title: requiredText("title"),
  author: requiredText("author"),
  genre: requiredText("genre"),
  available: z
    .boolean({ error: "available must be true or false" })
    .default(true),
}, bodyOptions);

// Schema for PATCH /books/:id
// Every field is optional (partial update), but at least one field must be sent.
export const updateBookSchema = z
  .strictObject({
    title: requiredText("title").optional(),
    author: requiredText("author").optional(),
    genre: requiredText("genre").optional(),
    available: z
      .boolean({ error: "available must be true or false" })
      .optional(),
  }, bodyOptions)
  .refine((data) => Object.keys(data).length > 0, {
    error: "At least one field (title, author, genre, available) must be provided",
  });

// Schema for the :id route parameter.
// Route params always arrive as strings, so z.coerce converts "3" into 3.
export const bookIdParamSchema = z.object({
  id: z.coerce
    .number({ error: "id must be a number" })
    .int({ error: "id must be a whole number" })
    .positive({ error: "id must be a positive number" }),
});

// TypeScript types generated automatically from the schemas.
export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
