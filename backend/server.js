
require("dotenv").config({
    path: __dirname + "/.env"
});

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

// Imports
const connectDB = require("./config/db");
const chatRoutes = require("./routes/chat.routes");

// Routes
app.get("/", (req, res) => {
    res.send("Welcome to SupportAI!");
});

app.use("/api/chat", chatRoutes);

// Error handling
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
});

// Start server
const PORT = 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`SupportAI running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    });
