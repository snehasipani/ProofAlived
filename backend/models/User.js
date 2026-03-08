const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    walletAddress: {
        type: String,
        required: true,
        unique: true
    },

    reputation: {
        type: Number,
        default: 1
    },

    joinedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("User", UserSchema);