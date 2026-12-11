const createEmbedding = require("./embeddings");

async function test() {
    const vector = await createEmbedding("Return policy is 7 days");
    console.log("Vector dimensions:", vector.length);
    }

test().catch(console.error);