
const axios = require("axios");

async function createEmbedding(text) {
    const response = await axios.post(
      
      "http://localhost:11434/api/embed",
        {
    model: "nomic-embed-text",
    input: text
}
    );

   return response.data.embeddings[0];
}

module.exports = createEmbedding;