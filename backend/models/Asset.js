const mongoose = require("mongoose");

const AssetSchema = new mongoose.Schema({

    ipfsHash: {
        type: String,
        required: true
    },

    creator: {
        type: String,
        required: true
    },

    tokenId: {
        type: Number
    },

    contentId: {
        type: Number
    },

    title: String,

    description: String,

    tags: [String],

    impactScore: {
        type: Number,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Asset", AssetSchema);