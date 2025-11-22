// File: routes/reservation.routes.js

const express = require('express');
const reservationController = require('../controllers/reservation.controller');
// const authMiddleware = require('../middleware/auth.middleware'); // Used for protected routes

const router = express.Router();

// Route to create a new reservation (e.g., POST /api/v1/reservations)
// The authMiddleware function would go before reservationController.createReservation if needed
router.post('/', reservationController.createReservation); 

// Route to get all reservations for a user
router.get('/:user_id', /* authMiddleware, */ reservationController.getUserReservations); 

module.exports = router;