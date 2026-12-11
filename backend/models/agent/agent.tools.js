
const { callMcpTool } = require("../mcp/mcp.client");

const tools = [
    {
        type: "function",
        function: {
            name: "getOrderByNumber",
            description: "Get complete order details using order number",
            parameters: {
                type: "object",
                properties: {
                    orderNumber: { type: "string" }
                },
                required: ["orderNumber"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "getRefundStatus",
            description: "Check refund status using order number",
            parameters: {
                type: "object",
                properties: {
                    orderNumber: { type: "string" }
                },
                required: ["orderNumber"]
            }
        }
    }
];

const executeTool = async (toolName, args) => {
    if (typeof args === "string") {
        args = JSON.parse(args);
    }

    if (!args?.orderNumber?.trim()) {
        throw new Error("Valid order number is required");
    }

    const result = await callMcpTool(toolName, {
        orderNumber: args.orderNumber.trim()
    });

    return result.content
        ?.filter(item => item.type === "text")
        .map(item => item.text)
        .join("\n") || "No result returned";
};

module.exports = { tools, executeTool };
