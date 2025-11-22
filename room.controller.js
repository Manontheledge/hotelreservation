// File: controllers/room.controller.js

const dbPool = require('../config/db.config'); // The connection pool

/**
 * @function getAvailableRooms
 * @description Handles GET request to find rooms available between two dates.
 * @param {object} req - Express request object (expects query params: check_in, check_out).
 * @param {object} res - Express response object.
 */
exports.getAvailableRooms = async (req, res) => {
    // Variable Declaration for incoming query parameters
    const { check_in, check_out } = req.query;

    if (!check_in || !check_out) {
        return res.status(400).json({ 
            message: 'Please provide both check_in and check_out dates in the query parameters.' 
        });
    }

    // Suggested variable names for SQL Query Parameters
    const checkInDate = check_in;
    const checkOutDate = check_out;

    // --- Core Availability Logic SQL Query ---
    // Selects rooms where the room_id is NOT in the set of reserved room IDs.
    // A room is considered RESERVED if its reservation period overlaps with the requested dates.
    const sqlQuery = `
        SELECT * FROM rooms 
        WHERE room_id NOT IN (
            SELECT room_id
            FROM reservations
            WHERE 
                -- Condition 1: Existing reservation starts during the requested period
                (check_in_date < ? AND check_out_date > ?) OR
                -- Condition 2: Existing reservation ends during the requested period
                (check_in_date < ? AND check_out_date > ?) OR
                -- Condition 3: Existing reservation fully contains the requested period
                (check_in_date >= ? AND check_out_date <= ?) OR
                -- Condition 4: Requested period fully contains the existing reservation
                (? < check_in_date AND ? > check_out_date)
            AND status IN ('Pending', 'Confirmed') -- Only check for active reservations
        )
        AND is_available = TRUE; -- Ensure the room is generally bookable
    `;

    // The query parameters must be provided in the order they appear in the SQL:
    const queryParams = [
        checkOutDate, checkInDate, // For Condition 1 (Overlap 1)
        checkOutDate, checkInDate, // For Condition 2 (Overlap 2)
        checkInDate, checkOutDate, // For Condition 3 (Containment)
        checkInDate, checkOutDate  // For Condition 4 (Reverse Containment)
    ];

    try {
        const [availableRooms] = await dbPool.execute(sqlQuery, queryParams);
        
        res.status(200).json({
            message: 'Available rooms retrieved successfully.',
            count: availableRooms.length,
            rooms: availableRooms
        });

    } catch (error) {
        console.error('Error finding available rooms:', error);
        res.status(500).json({ 
            message: 'Failed to search for available rooms.',
            error: error.message 
        });
    }
};