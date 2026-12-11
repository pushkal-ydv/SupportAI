
const mongoose = require("mongoose");
const dns = require("node:dns");

// Use Google DNS for MongoDB SRV lookup
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
};

module.exports = connectDB;
