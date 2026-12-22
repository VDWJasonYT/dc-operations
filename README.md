# DC Operations

An AI-powered data centre infrastructure dashboard built
with TensorPass AI Connect and the Model Context Protocol.

## Features

- Infrastructure monitoring dashboard
- Power utilization and cooling performance charts
- Equipment status and alert monitoring
- TensorPass AI Connect interface
- Read-only MCP equipment retrieval tool

## Technology Stack

- HTML5, CSS3 and JavaScript
- Chart.js
- Node.js and Express
- Model Context Protocol SDK
- TensorPass AI Connect
- JSON data storage

## Getting Started

Install dependencies:

    npm ci

Start the application:

    node server.js

Open http://127.0.0.1:3001 in your browser.

## MCP Server

Endpoint: http://127.0.0.1:3001/api/mcp

Available tool:

- get_equipment_status

The tool returns simulated equipment loads, categories
and operational statuses.

## Testing

The MCP equipment retrieval tool was successfully
tested using MCP Inspector.

## Current Limitations

- All infrastructure data is simulated.
- ChatGPT authentication through AI Wallet remains unresolved.
- End-to-end AI tool execution has not yet been verified.
- The application currently runs locally.

## Development

Built by Jason Scholtz with AI-assisted development.

Developed as a demonstration project for TensorPass.
