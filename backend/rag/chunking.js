
function chunkDocuments(documents, chunkSize = 300, overlap = 50) {
    const chunks = [];

    for (const doc of documents) {
        const words = doc.content.trim().split(/\s+/);

        for (let i = 0; i < words.length; i += chunkSize - overlap) {
            const content = words.slice(i, i + chunkSize).join(" ");

            if (!content) continue;

            chunks.push({
                id: doc.id,
                category: doc.category,
                content
            });
        }
    }

    return chunks;
}

module.exports = chunkDocuments;
