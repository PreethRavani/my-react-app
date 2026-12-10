// Experiment 08 (Student Activity): Book Management REST API using Express.js
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", price: 450 },
  { id: 2, title: "Atomic Habits", author: "James Clear", price: 399 },
];

app.get("/books", (req, res) => res.json(books));

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author,
    price: Number(req.body.price),
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  book.title = req.body.title;
  book.author = req.body.author;
  book.price = Number(req.body.price);
  res.json(book);
});

app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Book not found" });
  const deleted = books.splice(index, 1);
  res.json({ message: "Book deleted successfully", book: deleted[0] });
});

app.listen(PORT, () => console.log(`Books API running on http://localhost:${PORT}`));
