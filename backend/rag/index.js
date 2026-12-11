
require("dotenv").config();

const connectDB = require("../config/db");
const prepareDocuments = require("./prepare");
const createEmbedding = require("./embeddings");
const RagChunk = require("../models/RagChunk");

async function indexDocuments() {
    await connectDB();

    const chunks = prepareDocuments();
    await RagChunk.deleteMany({});
    

    for (const chunk of chunks) {
        const embedding = await createEmbedding(chunk.content);

        await RagChunk.create({
            content: chunk.content,
            category: chunk.category,
            sourceId: chunk.id,
            embedding
        });

        console.log(`Indexed: ${chunk.id}`);
    }

    console.log("All documents indexed successfully!");
}

indexDocuments().catch(console.error);
