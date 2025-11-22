// File: controllers/reservation.controller.js

const dbPool = require('../config/db.config'); // The connection pool
// Note: In a real app, you would import a Reservation MODEL, not the pool directly.

/**
 * @function createReservation
 * @description Handles POST request to create a new reservation.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 */
exports.createReservation = async (req, res) => {
    // Variable Declaration for incoming data (Destructuring)
    const { user_id, room_id, check_in_date, check_out_date, total_price } = req.body;

    // Basic data validation
    if (!user_id || !room_id || !check_in_date || !check_out_date) {
        return res.status(400).json({ 
            message: 'Missing required reservation details (user_id, room_id, dates).' 
        });
    }

    // Suggested variable names for SQL Query Parameters
    const checkIn = new Date(check_in_date);
    const checkOut = new Date(check_out_date);
    const totalPrice = total_price || 0;
    
    // The actual SQL query (Using placeholders for security)
    const sqlQuery = `
        INSERT INTO reservations (user_id, room_id, check_in_date, check_out_date, total_price, status)
        VALUES (?, ?, ?, ?, ?, 'Pending')
    `;
    const queryParams = [user_id, room_id, checkIn, checkOut, totalPrice];

    try {
        // Execute the query using the connection pool
        const [result] = await dbPool.execute(sqlQuery, queryParams);
        
        // Success response
        res.status(201).json({
            message: 'Reservation successfully created.',
            reservationId: result.insertId,
            data: { 
                userId: user_id, 
                roomId: room_id,
                checkIn: checkIn.toISOString().split('T')[0]
            }
        });
    } catch (error) {
        console.error('Error creating reservation:', error);
        res.status(500).json({ 
            message: 'Failed to create reservation.',
            error: error.message 
        });
    }
};