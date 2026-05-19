# 📚 Library App

A dynamic Library application built with HTML, CSS, and JavaScript for **The Odin Project JavaScript Course**.

This project focuses on:

- JavaScript objects
- Constructor functions
- Arrays
- DOM manipulation
- Dynamic rendering
- Form handling
- Event listeners
- Data attributes
- Prototype methods

---

# 📸 Screenshot

![Library App Preview](./screenshots/odin-library-preview.png)

---

# 🚀 Features

## ✅ Add New Books

Users can:

- Add title
- Add author
- Add page count
- Mark book as read/unread

## ✅ Remove Books

Each book card contains a remove button.

## ✅ Toggle Read Status

Users can switch books between:

- Read
- Not Read

## ✅ Dynamic Rendering

Books are automatically rendered from the `myLibrary` array.

## ✅ Unique IDs

Each book receives a unique ID using:

```js
crypto.randomUUID()
```

---

# 🛠️ Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (Vanilla JS)

---

# 📂 Project Structure

```txt
library/
│
├── index.html
├── styles.css
├── script.js
├── README.md
│
└── screenshots/
    └── library-preview.png
```

---

# 🧠 JavaScript Concepts Practiced

## Constructor Functions

```js
function Book(title, author, pages, read) {
  this.title = title;
}
```

## Prototype Methods

```js
Book.prototype.toggleReadStatus = function () {
  this.read = !this.read;
};
```

## Arrays

```js
const myLibrary = [];
```

## DOM Manipulation

```js
document.createElement()
```

## Event Listeners

```js
addEventListener()
```

## Data Attributes

```js
bookCard.dataset.id = book.id;
```

---

# 📚 How the App Works

## 1. User Opens Form

The “New Book” button opens a dialog modal.

## 2. User Submits Book

Book information is collected from the form.

## 3. New Book Object Created

A new `Book` object is generated and stored in:

```js
myLibrary
```

## 4. Library Re-renders

The page updates automatically and displays the new book card.

---

# ▶️ How to Run

## 1. Clone Repository

```bash
git clone https://github.com/your-username/library.git
```

## 2. Open Folder

```bash
cd library
```

## 3. Run in Browser

Open:

```txt
index.html
```

OR use VS Code Live Server.

---

# 📸 Adding Screenshots

Create a folder:

```txt
screenshots/
```

Add your screenshot:

```txt
library-preview.png
```

Then reference it in README:

```md
![Library App Preview](./screenshots/library-preview.png)
```

---

# 💡 Future Improvements

Possible upgrades:

- Local storage persistence
- Search books
- Filter by read status
- Edit book information
- Dark mode
- Categories/tags
- Book ratings
- Responsive mobile design
- React version
- Backend database version

---

# 🧠 Course Reference

Project from:

## The Odin Project

JavaScript Course

---

# 👨‍💻 Author

Horatio Hanley

Psychology Student @ SNHU  
Aspiring Full-Stack Developer  
Building projects that combine psychology and technology.

---

# ⭐ Acknowledgments

- The Odin Project
- Open-source web development community
