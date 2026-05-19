// Array where all book objects will be stored
const myLibrary = [];

// HTML Elements
const myBookshelf = document.querySelector("#bookshelf");
const newBookBtn = document.querySelector("#new-book-btn");
const bookLog = document.querySelector("#book-log");
const bookForm = document.querySelector("#book-form");
const cancelBtn = document.querySelector("#cancel-btn");


// Book Constructor Object
function Book(title, author, pages, read) {
  // Create unique ID for each book 
  this.id = crypto.randomUUID();
  console.log(`Book ID: ${this.id}`)

  // Title
  this.title = title;
  // Author
  this.author = author;
  // Pages
  this.pages = pages;
  // Has Read
  this.read = read;
}

// Prototype method to toggle read status
Book.prototype.toggleReadStatus = function () {
  this.read = !this.read;
};

// Function that creates a new book and stores it in the array
function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);

  myLibrary.push(newBook);

  // Generate Books
  renderLibrary();
}

// Function that loops through array and displays books
function renderLibrary() {
  // Make sure bookshelf is empty
  myBookshelf.innerHTML = "";

  // Create a book card for each book
  myLibrary.forEach((book) => {
    // Create book card
    const bookCard = document.createElement("article");

    // Add class
    bookCard.classList.add("book-card");

    // Connect DOM card to the actual book object
    bookCard.dataset.id = book.id;

    // Generate card details
    bookCard.innerHTML = `
    <h3>${book.title}</h3>
    <p><strong>Author:</strong> ${book.author}</p>
    <p><strong>Pages:</strong> ${book.pages}</p>
    <p class="status ${book.read ? "read" : "not-read"}">
    ${book.read ? "Read" : "Not Read"}</p>

    <div class="card-buttons">
      <button class="toggle-btn">Toggle Read</button>
      <button class="remove-btn">Remove</button>
    </div>

    `;
    // Place book on shelf
    myBookshelf.appendChild(bookCard);
  })
  

}

// Open Book Log
newBookBtn.addEventListener("click", () => {
  bookLog.showModal();
})

// Close Book Log
cancelBtn.addEventListener("click", () => {
  bookLog.close();
})

// Handle Book Form Submission
bookForm.addEventListener("submit", (e) => {
  // Stop form from refreshing or sending to server
  e.preventDefault();

  // Get book details
  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const read = document.querySelector("#read").checked;

  // Add book to bookshelf
  addBookToLibrary(title, author, pages, read);

  // Clear form
  bookForm.reset();
  // Close book log
  bookLog.close();
});

// Handle remove and toggle buttons
myBookshelf.addEventListener("click", (event) => {
  const selectedCard = event.target.closest(".book-card");

  if (!selectedCard) return;

  const bookId = selectedCard.dataset.id;

  const book = myLibrary.find((book) => book.id === bookId);

  if (event.target.classList.contains("remove-btn")) {
    const bookIndex = myLibrary.findIndex((book) => book.id === bookId);

    myLibrary.splice(bookIndex, 1);

    renderLibrary();
  }

  if (event.target.classList.contains("toggle-btn")) {
    book.toggleReadStatus();

    renderLibrary();
  }
});

// Starter Books
addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("Deep Work", "Cal Newport", 304, false);
addBookToLibrary("The Psychology of Money", "Morgan Housel", 256, true);