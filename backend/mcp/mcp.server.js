
require("dotenv").config({ path: __dirname + "/../.env" });

const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { z } = require("zod");

const connectDB = require("../config/db");
const {
    getOrderByNumber,
    getRefundStatus
} = require("../tools/order.tools");

// MCP uses stdout for communication; keep logs on stderr.
console.log = console.error;

const server = new McpServer({
    name: "supportai-order-server",
    version: "1.0.0"
});

server.tool(
    "getOrderByNumber",
    "Get complete order details using order number",
    { orderNumber: z.string().min(1) },
    async ({ orderNumber }) => {
        const order = await getOrderByNumber(orderNumber);

        return {
            content: [{
                type: "text",
                text: JSON.stringify(order || { message: "Order not found" })
            }]
        };
    }
);

server.tool(
    "getRefundStatus",
    "Check refund status using order number",
    { orderNumber: z.string().min(1) },
    async ({ orderNumber }) => {
        const status = await getRefundStatus(orderNumber);

        return {
            content: [{
                type: "text",
                text: JSON.stringify(status ?? "Order not found")
            }]
        };
    }
);

async function startServer() {
    await connectDB();

    const transport = new StdioServerTransport();
    await server.connect(transport);
}

startServer().catch(error => {
    console.error("MCP Server Error:", error);
    process.exit(1);
});
