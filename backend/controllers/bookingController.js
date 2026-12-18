const Booking = require('../models/Booking');

// Create Booking
exports.createBooking = async (req, res) => {
    try {
        const booking = new Booking(req.body);

        await booking.save();

        res.status(201).json({
            message: 'Booking created successfully',
            booking: booking
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get All Bookings
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('customer')
            .populate('room');

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Booking By ID
exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('customer')
            .populate('room');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json(booking);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Update Booking
exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking updated successfully',
            booking: booking
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete Booking
exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};