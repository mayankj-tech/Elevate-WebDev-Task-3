# BookShelf — Personal Digital Library & REST API

A full-stack Book Management Web Application built with **Node.js**, **Express.js**, **HTML5**, **CSS3**, and **Vanilla JavaScript**. BookShelf pairs a modern, responsive library dashboard with a RESTful Express backend using in-memory storage.

---

## Features

- **Full CRUD Operations:** Create, read, update, and delete books connected directly to a live Express REST API via `fetch()`.
- **Real-Time Search & Filtering:** Search books instantly by title or author, filter by category, and sort alphabetically or by recently added.
- **Dynamic Library Statistics:** Live counters for total books, favorite books, recent additions, and unique categories.
- **Favorites & Reading List:** Star favorite books and bookmark titles to a personal reading list persisted in `localStorage`.
- **Interactive Modals & Toasts:** Clean modals for adding, editing, viewing book details, and confirming deletions, accompanied by non-intrusive toast notifications and an activity log.
- **Responsive Layout:** Collapsible mobile navigation drawer, adaptive grids, and support for desktop, tablet, and mobile viewports.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+), Remix Icons, Google Fonts (`Plus Jakarta Sans` & `Inter`)
- **Backend:** Node.js, Express.js (`express.json()`, `express.static()`)
- **Data Storage:** In-memory JavaScript array (no external database required)
- **API Testing:** Postman

---

## Project Structure

```text
book-management/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
