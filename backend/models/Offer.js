const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,

    discountType: {
        type: String,
        enum: ["percentage", "flat"],
        required: true,
    },

    discountValue: { type: Number, required: true },

    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
        default: null,
    },

    validFrom: Date,
    validTill: Date,

    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Offer", offerSchema);
