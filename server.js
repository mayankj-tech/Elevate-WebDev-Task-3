const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Serve static frontend files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store with rich initial sample books
let books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    description: "An easy and practical guide to building good habits and breaking bad ones through tiny daily improvements.",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Dune",
    author: "Frank Herbert",
    category: "Sci-Fi",
    description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world.",
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    description: "Timeless lessons on wealth, greed, and happiness exploring the strange ways people think about money.",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    description: "Rules for focused success in a distracted world, teaching you how to master complicated information quickly.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    description: "A handbook of agile software craftsmanship detailing principles, patterns, and practices of writing clean code.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    description: "Between life and death there is a library, and within that library, the shelves go on forever offering infinite alternate lives.",
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80"
  }
];

// Track next unique ID safely even after deletions
let nextId = 7;

// Default fallback cover if user leaves cover URL empty
const DEFAULT_COVER = "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80";

/**
 * GET /books
 * Retrieve all books in the collection
 */
app.get('/books', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching books."
    });
  }
});

/**
 * POST /books
 * Add a new book to the collection
 */
app.post('/books', (req, res) => {
  try {
    const { title, author, category, description, cover } = req.body;

    // Validate required fields
    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Book title is required."
      });
    }

    if (!author || typeof author !== 'string' || !author.trim()) {
      return res.status(400).json({
        success: false,
        message: "Author name is required."
      });
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category is required."
      });
    }

    const newBook = {
      id: nextId++,
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      description: description && description.trim() ? description.trim() : "No description provided for this book.",
      cover: cover && cover.trim() ? cover.trim() : DEFAULT_COVER
    };

    books.push(newBook);

    res.status(201).json({
      success: true,
      message: "Book added successfully.",
      data: newBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while creating the book."
    });
  }
});

/**
 * PUT /books/:id
 * Update an existing book by ID
 */
app.put('/books/:id', (req, res) => {
  try {
    const bookId = parseInt(req.params.id, 10);

    // Validate ID parameter
    if (isNaN(bookId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID format."
      });
    }

    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${bookId} not found.`
      });
    }

    const { title, author, category, description, cover } = req.body;

    // Validate required fields
    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Book title is required."
      });
    }

    if (!author || typeof author !== 'string' || !author.trim()) {
      return res.status(400).json({
        success: false,
        message: "Author name is required."
      });
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category is required."
      });
    }

    // Update book object while preserving its ID
    const updatedBook = {
      id: bookId,
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      description: description && description.trim() ? description.trim() : "No description provided for this book.",
      cover: cover && cover.trim() ? cover.trim() : books[bookIndex].cover || DEFAULT_COVER
    };

    books[bookIndex] = updatedBook;

    res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: updatedBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while updating the book."
    });
  }
});

/**
 * DELETE /books/:id
 * Delete a book from the collection by ID
 */
app.delete('/books/:id', (req, res) => {
  try {
    const bookId = parseInt(req.params.id, 10);

    // Validate ID parameter
    if (isNaN(bookId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID format."
      });
    }

    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${bookId} not found.`
      });
    }

    const deletedBook = books.splice(bookIndex, 1)[0];

    res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
      data: deletedBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting the book."
    });
  }
});

// Handle malformed JSON payloads gracefully
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload."
    });
  }
  res.status(500).json({
    success: false,
    message: "Unexpected server error."
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`BookShelf server running at http://localhost:${PORT}`);
});