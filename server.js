const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const {
    McpServer
} = require("@modelcontextprotocol/sdk/server/mcp.js");

const {
    StreamableHTTPServerTransport
} = require("@modelcontextprotocol/sdk/server/streamableHttp.js");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function createMcpServer() {
    const server = new McpServer({
        name: "dc-operations",
        version: "1.0.0"
    });

    server.registerTool(
        "get_equipment_status",
        {
            description: "Retrieve simulated data centre equipment status and load.",
            inputSchema: {}
        },
        async () => {
            const equipment = JSON.parse(
                fs.readFileSync(
                    path.join(__dirname, "equipment.json"),
                    "utf8"
                )
            );

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            simulated: true,
                            equipment
                        }, null, 2)
                    }
                ]
            };
        }
    );

    return server;
}

app.post("/api/mcp", async (req, res) => {
    const server = createMcpServer();

    const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined
    });

    res.on("close", () => {
        transport.close();
        server.close();
    });

    try {
        await server.connect(transport);
        await transport.handleRequest(req, res, req.body);
    } catch (error) {
        console.error(error);

        if (!res.headersSent) {
            res.status(500).json({
                error: "MCP server error"
            });
        }
    }
});

app.get("/health", (req, res) => {
    res.json({
        status: "online",
        service: "DC Operations MCP Server"
    });
});

app.listen(3001, "127.0.0.1", () => {
    console.log("DC Operations MCP Server running");
    console.log("http://127.0.0.1:3001/api/mcp");
});