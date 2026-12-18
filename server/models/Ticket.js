const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    priority: {
      type: String,
      enum: { values: ['Low', 'Medium', 'High'], message: 'Priority must be Low, Medium or High' },
      default: 'Medium',
    },
    status: {
      type: String,
      enum: { values: ['Open', 'In Progress', 'Resolved'], message: 'Status must be Open, In Progress or Resolved' },
      default: 'Open',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ticket', ticketSchema);
