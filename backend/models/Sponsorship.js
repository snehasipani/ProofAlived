const mongoose = require("mongoose");

const SponsorshipSchema = new mongoose.Schema({

    contentId: {
        type: Number,
        required: true
    },

    sponsor: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Sponsorship", SponsorshipSchema);