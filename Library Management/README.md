# Library Management API

A small Express and MongoDB API for the class assignment. It stores books and issue records in MongoDB.

## Start the project

1. Install [Node.js](https://nodejs.org/) and run MongoDB on your computer.
2. Open a terminal in this folder and run `npm install`.
3. Run `npm start`.

The API starts at `http://localhost:3000`. If MongoDB uses a different address, set the `MONGO_URL` environment variable before starting the server.

## Book routes

| Method | URL | What it does |
| --- | --- | --- |
| POST | `/api/books` | Add a book |
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

Book JSON needs `title`, `author`, and `copies`. Copies must be zero or more.

Example body:

```json
{
  "title": "The Hobbit",
  "author": "J. R. R. Tolkien",
  "copies": 3
}
```

## Issue and return routes

| Method | URL | What it does |
| --- | --- | --- |
| POST | `/api/issues` | Issue a book to a student |
| GET | `/api/issues` | List issue records with book details |
| PUT | `/api/issues/:id/return` | Return an issued book |

Issue JSON needs `studentName` and `bookId`. `bookId` is the MongoDB ID of a book. The API refuses to issue a missing book or one with no copies. Issuing reduces its copies by one. Returning restores one copy and marks the issue `Returned`; returning the same issue twice is rejected.

## Folders

- `models` defines the book and issue data.
- `controllers` contains the work each API route performs.
- `routes` connects URLs to controller functions.
- `server.js` connects to MongoDB and starts Express.
