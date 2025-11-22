// File: routes/room.routes.js

const express = require('express');
const roomController = require('../controllers/room.controller');

const router = express.Router();

// New route for availability check
// Example usage: GET /api/v1/rooms/available?check_in=2025-12-01&check_out=2025-12-05
router.get('/available', roomController.getAvailableRooms); 

// Example route for getting a specific room (you would add more here)
router.get('/:room_id', roomController.getRoomById); 

module.exports = router;