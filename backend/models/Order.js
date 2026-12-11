
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    items: [{
        name: String,
        quantity: Number,
        price: Number
    }],

    totalAmount: {
        type: Number,
        required: true
    },

      orderNumber: {
    type: String,
    required: true,
    unique: true
},
    status: {
        type: String,
        enum: ["Processing", "Shipped", "Delivered", "Cancelled"],
        default: "Processing"
    },

    refundStatus: {
        type: String,
        enum: ["None", "Requested", "Processing", "Completed"],
        default: "None"
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
