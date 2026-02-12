import fs from "fs";
import path from "path";

export interface Book {
    bookNo: number;
    bookName: string;
}

const dbPath = path.join(process.cwd(), "data", "books.json");

export function readBooks(): Book[] {
    const data = fs.readFileSync(dbPath, "utf-8");
    const json = JSON.parse(data);
    return json.books;
}

export function addBook(bookName: string): Book {

    if (!bookName || bookName.trim() === "") {
        throw new Error("Book name empty");
    }

    const books = readBooks();

    const nextNo =
        books.length > 0
            ? Math.max(...books.map(b => b.bookNo)) + 1
            : 1;

    const newBook: Book = {
        bookNo: nextNo,
        bookName
    };

    books.push(newBook);

    fs.writeFileSync(dbPath, JSON.stringify({ books }, null, 2));

    return newBook;
}

export function deleteBook(bookNo: number): boolean {

    const books = readBooks();

    let newBooks = books.filter(b => b.bookNo !== bookNo);

    if (newBooks.length === books.length) return false;
    newBooks = newBooks.map((b, index) => ({
        bookNo: index + 1,
        bookName: b.bookName
    }));

    fs.writeFileSync(dbPath, JSON.stringify({ books: newBooks }, null, 2));

    return true;
}


export function updateBook(bookNo: number, newName: string): Book | null {

    if (!newName || newName.trim() === "") return null;

    const books = readBooks();

    const book = books.find(b => b.bookNo === bookNo);

    if (!book) return null;

    book.bookName = newName;

    fs.writeFileSync(dbPath, JSON.stringify({ books }, null, 2));

    return book;
}

export function searchBooks(keyword: string): Book[] {

    const books = readBooks();

    return books.filter(b =>
        b.bookName.toLowerCase().includes(keyword.toLowerCase())
    );
}
