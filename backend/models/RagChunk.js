
const mongoose = require("mongoose");

const ragChunkSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    sourceId: {
        type: String
    },
    embedding: {
        type: [Number],
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("RagChunk", ragChunkSchema);
