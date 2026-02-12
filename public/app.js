async function loadBooks() {

    const res = await fetch("/books");
    const books = await res.json();

    renderBooks(books);
}

function renderBooks(books) {

    const el = document.getElementById("book-list");

    el.innerHTML = books.map(b => `
        <div class="book-item">

            <div>
                <strong>#${b.bookNo}</strong>
                <input value="${b.bookName}" id="name-${b.bookNo}">
            </div>

            <div class="book-actions">
                <button class="btn update-btn" onclick="updateBook(${b.bookNo})">
                    Update
                </button>

                <button class="btn delete-btn" onclick="deleteBook(${b.bookNo})">
                    Delete
                </button>
            </div>

        </div>
    `).join("");
}

// DELETE
async function deleteBook(id) {

    if (!confirm("Delete this book?")) return;

    await fetch(`/books/delete/${id}`, {
        method: "POST"
    });

    loadBooks();
}

async function updateBook(id) {

    const newName = document.getElementById(`name-${id}`).value;

    await fetch(`/books/update/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ bookName: newName })
    });

    loadBooks();
}


async function searchBooks() {

    const keyword = document.getElementById("search-input").value;

    const res = await fetch(`/books/search?keyword=${keyword}`);
    const books = await res.json();

    renderBooks(books);
}

window.addEventListener("DOMContentLoaded", loadBooks);
