const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
        required: true,
    },

    reservationDate: { type: Date, required: true },
    numberOfGuests: { type: Number, required: true },

    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled"],
        default: "pending",
    },
}, { timestamps: true });

module.exports = mongoose.model("Reservation", reservationSchema);
