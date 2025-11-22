// File: server.js
require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

// Import routes
const userRoutes = require('./routes/user.routes');
const roomRoutes = require('./routes/room.routes');
const reservationRoutes = require('./routes/reservation.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// === Middleware ===
// Security
app.use(helmet());
// CORS (Allows frontend on a different port to communicate)
app.use(cors({
    origin: 'http://localhost:8080' // Replace with your frontend URL
}));
// Body Parser to handle JSON requests
app.use(express.json());
// Body Parser to handle URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// === API Routes ===
// Prefix all API routes with /api/v1
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/reservations', reservationRoutes);

// Simple root route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Hotel Reservation API.' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
    console.log(`Access at http://localhost:${PORT}`);
});