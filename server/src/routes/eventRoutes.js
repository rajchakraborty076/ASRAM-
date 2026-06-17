const express = require('express');
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getEvents)
  .post(authorize('admin', 'faculty'), createEvent);

router.route('/:id')
  .get(getEvent)
  .put(authorize('admin', 'faculty'), updateEvent)
  .delete(authorize('admin', 'faculty'), deleteEvent);

module.exports = router;
