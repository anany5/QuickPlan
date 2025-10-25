const express = require('express');
const router = express.Router();
const {protect} = require('../middleware/authMiddleware');
const {createEvent, getEvent, getEvents, updateEvent, deleteEvent} = require('../controllers/eventController');

router.route('/')
    .get(protect, getEvents)
    .post(protect, createEvent);

router.route('/:id')
    .get(protect, getEvent)
    .put(protect, updateEvent)
    .delete(protect, deleteEvent);

module.exports = router;