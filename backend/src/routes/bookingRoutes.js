const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings } = require('../controllers/bookingController');
const Booking = require('../models/Booking');
const jwt = require('jsonwebtoken');

// Token verification middleware
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ msg: "No token provided" });
    
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info to request
        next();
    } catch (err) {
        res.status(403).json({ msg: "Invalid token" });
    }
};

// DELETE /api/bookings/:id - To cancel/remove a booking
// ✅ CHANGED authMiddleware to verifyToken
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        // Security check: Only the user who made the booking can delete it
        // Note: Make sure your decoded token stores user id as .id
        if (booking.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to cancel this booking" });
        }

        await Booking.findByIdAndDelete(req.params.id);
        res.json({ message: "Booking cancelled successfully" });
    } catch (err) {
        console.error("Error deleting booking:", err.message);
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// POST route
router.post('/book', verifyToken, createBooking);

// GET route
router.get('/my-bookings', verifyToken, getUserBookings);

module.exports = router;