const mongoose = require('mongoose');
const Book = require('../models/Book');
const Issue = require('../models/Issue');

async function issueBook(req, res) {
  try {
    const { studentName, bookId } = req.body;
    if (!studentName || !bookId) {
      return res.status(400).json({ message: 'studentName and bookId are required' });
    }
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ message: 'Invalid bookId' });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.copies < 1) {
      return res.status(400).json({ message: 'No copies of this book are available' });
    }

    book.copies -= 1;
    await book.save();
    const issue = await Issue.create({ studentName, bookId });
    res.status(201).json(issue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getIssues(req, res) {
  try {
    const issues = await Issue.find().populate('bookId', 'title author');
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function returnBook(req, res) {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue record not found' });
    if (issue.status === 'Returned') {
      return res.status(400).json({ message: 'This book has already been returned' });
    }

    const book = await Book.findById(issue.bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    book.copies += 1;
    issue.status = 'Returned';
    await book.save();
    await issue.save();
    res.status(200).json({ message: 'Book returned successfully', issue });
  } catch (error) {
    res.status(400).json({ message: 'Invalid issue ID' });
  }
}

module.exports = { issueBook, getIssues, returnBook };
