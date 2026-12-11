
const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = require("@modelcontextprotocol/sdk/client/stdio.js");
const path = require("path");

let client;

async function getMcpClient() {
    if (client) return client;

    const transport = new StdioClientTransport({
        command: process.execPath,
        args: [path.join(__dirname, "mcp.server.js")],
        env: process.env
    });

    client = new Client(
        { name: "supportai-agent", version: "1.0.0" },
        { capabilities: {} }
    );

    await client.connect(transport);
    return client;
}

async function listMcpTools() {
    const mcp = await getMcpClient();
    return await mcp.listTools();
}

async function callMcpTool(name, args) {
    const mcp = await getMcpClient();
    return await mcp.callTool({ name, arguments: args });
}


async function closeMcpClient() {
    if (client) {
        await client.close();
        client = null;
    }
}


module.exports = {
    getMcpClient,
    listMcpTools,
    callMcpTool,
    closeMcpClient
};