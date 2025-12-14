const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
        required: true,
    },

    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },

    category: {
        type: String,
        enum: ["starter", "main", "dessert", "beverage"],
    },

    isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("MenuItem", menuItemSchema);
