const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  status: {
    type: String,
    enum: ['Issued', 'Returned'],
    default: 'Issued'
  },
  issueDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Issue', issueSchema);
