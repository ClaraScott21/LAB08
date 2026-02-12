import express from "express";
import path from "path";
import {
    readBooks,
    addBook,
    deleteBook,
    updateBook,
    searchBooks
} from "./services/bookFileDb";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

app.get("/books", (req, res) => {
    res.json(readBooks());
});

app.post("/books/add", (req, res) => {

    const { bookName } = req.body;

    if (!bookName) return res.status(400).send("Book required");

    addBook(bookName);

    res.redirect("/");
});

app.post("/books/delete/:id", (req, res) => {

    deleteBook(Number(req.params.id));

    res.redirect("/");
});

app.post("/books/update/:id", (req, res) => {

    const id = Number(req.params.id);
    const { bookName } = req.body;

    updateBook(id, bookName);

    res.redirect("/");
});

app.get("/books/search", (req, res) => {

    const keyword = String(req.query.keyword || "");

    res.json(searchBooks(keyword));
});

app.listen(PORT, () => {
    console.log(`Server running http://localhost:${PORT}`);
});
