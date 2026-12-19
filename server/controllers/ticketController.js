const Ticket = require('../models/Ticket');
const { asyncHandler } = require('../middleware/errorHandler');

const ALLOWED_STATUSES = ['Open', 'In Progress', 'Resolved'];

// Only allow these fields from the request body.
// Undefined and null values are skipped, so the schema defaults apply.
const pickFields = (body = {}) => {
  const allowed = ['title', 'description', 'priority', 'status'];
  const data = {};
  allowed.forEach((key) => {
    if (body[key] !== undefined && body[key] !== null) data[key] = body[key];
  });
  return data;
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/tickets
const createTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.create(pickFields(req.body));
  res.status(201).json(ticket);
});

// GET /api/tickets?status=Open&search=login
const getTickets = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const filter = {};

  if (status !== undefined) {
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        message: 'status must be Open, In Progress or Resolved',
      });
    }
    filter.status = status;
  }

  if (search !== undefined) {
    if (typeof search !== 'string') {
      return res.status(400).json({ message: 'search must be a single text value' });
    }
    filter.title = { $regex: escapeRegex(search), $options: 'i' };
  }

  const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
  res.json(tickets);
});

// GET /api/tickets/:id
const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json(ticket);
});

// PUT /api/tickets/:id
const updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    new: true,
    runValidators: true,
  });
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json(ticket);
});

// DELETE /api/tickets/:id
const deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json({ message: 'Ticket deleted' });
});

module.exports = { createTicket, getTickets, getTicketById, updateTicket, deleteTicket };
