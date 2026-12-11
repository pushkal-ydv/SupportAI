const axios = require("axios");


const ollama = axios.create({
    baseURL: "http://localhost:11434/api",
    timeout: 120000
});
module.exports = ollama;