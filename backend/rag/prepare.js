
const documents = require("./documents");
const chunkDocuments = require("./chunking");

function prepareDocuments() {
    return chunkDocuments(documents);
}

const chunks = prepareDocuments();

console.log("Prepared chunks:", chunks);

module.exports = prepareDocuments;
