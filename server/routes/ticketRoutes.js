const express = require('express');
const {
  createTicket, getTickets, getTicketById, updateTicket, deleteTicket,
} = require('../controllers/ticketController');

const router = express.Router();

router.route('/').get(getTickets).post(createTicket);
router.route('/:id').get(getTicketById).put(updateTicket).delete(deleteTicket);

module.exports = router;
