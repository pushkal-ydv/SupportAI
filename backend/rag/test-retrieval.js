
require("dotenv").config();

const connectDB = require("../config/db");
const retrieveRelevantChunks = require("./retrieve");

async function testRetrieval() {
    await connectDB();

    const question = "Can I return my product after 5 days?";

    const results = await retrieveRelevantChunks(question);

    console.log("\nCustomer Question:", question);
    console.log("\nRetrieved Results:");

    results.forEach((chunk, index) => {
        console.log(`\nResult ${index + 1}`);
        console.log("Category:", chunk.category);
        console.log("Content:", chunk.content);
        console.log("Similarity:", chunk.score.toFixed(4));
    });

    process.exit(0);
}

testRetrieval().catch((error) => {
    console.error("Retrieval test failed:", error);
    process.exit(1);
});
