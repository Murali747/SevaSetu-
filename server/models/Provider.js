const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    serviceCategory: {
        type: String,
        enum: ["Electrician", "Plumber"],
        required: true
    },

    description: {
        type: String,
        required: true
    },

    experience: {
        type: Number,
        default: 0
    },

    price: {
        type: Number,
        required: true
    },

    location: {
        address: {
            type: String,
            required: true
        },

        latitude: {
            type: Number
        },

        longitude: {
            type: Number
        }
    },

    availability: {
        type: Boolean,
        default: true
    },

    verificationStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Provider", providerSchema);