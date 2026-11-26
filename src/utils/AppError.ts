// A custom error class that carries an HTTP status code.
// Controllers throw it (for example a 404), and the error-handling
// middleware turns it into a JSON response.
export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}
