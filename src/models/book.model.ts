// The Book model describes the shape of every book stored in our API.
// TypeScript uses this interface to check that we always use books correctly.
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  available: boolean;
}
