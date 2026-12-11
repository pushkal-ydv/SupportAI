
const createEmbedding = require("./embeddings");
const RagChunk = require("../models/RagChunk");

function cosineSimilarity(vectorA, vectorB) {
    if (
        !Array.isArray(vectorA) ||
        !Array.isArray(vectorB) ||
        vectorA.length !== vectorB.length ||
        vectorA.length === 0
    ) {
        return 0;
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
        magnitudeA += vectorA[i] ** 2;
        magnitudeB += vectorB[i] ** 2;
    }

    if (magnitudeA === 0 || magnitudeB === 0) return 0;

    return dotProduct / (
        Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB)
    );
}

async function retrieveRelevantChunks(
    question,
    topK = 3,
    threshold = 0.50
) {
    const questionEmbedding = await createEmbedding(question);

    if (!questionEmbedding || questionEmbedding.length === 0) {
        throw new Error("Question embedding could not be generated");
    }

    const storedChunks = await RagChunk.find({}).lean();

    if (!storedChunks.length) {
        console.log("RAG: No stored chunks found");
        return [];
    }

    const scoredChunks = storedChunks
        .map((chunk) => {
            const score = cosineSimilarity(
                questionEmbedding,
                chunk.embedding
            );

            return {
                content: chunk.content,
                category: chunk.category,
                sourceId: chunk.sourceId,
                score
            };
        })
        .filter((chunk) => Number.isFinite(chunk.score))
        .sort((a, b) => b.score - a.score);

    console.log(
        "RAG similarity scores:",
        scoredChunks.map(chunk => ({
            category: chunk.category,
            score: Number(chunk.score.toFixed(4))
        }))
    );

    const relevantChunks = scoredChunks
        .filter(chunk => chunk.score >= threshold)
        .slice(0, topK);

    console.log(
        "RAG retrieved:",
        relevantChunks.map(chunk => chunk.category)
    );

    return relevantChunks;
}

module.exports = retrieveRelevantChunks;
