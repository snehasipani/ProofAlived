const mongoose = require("mongoose");

const LineageEdgeSchema = new mongoose.Schema({

    parentId: {
        type: Number,
        required: true
    },

    childId: {
        type: Number,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("LineageEdge", LineageEdgeSchema);