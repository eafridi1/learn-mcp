Live MCP endpoint: https://learn-mcp-step-01.eafridi.workers.dev/mcp

# Step 01 — Hello World Remote MCP

## Deployment
- Platform: Cloudflare Workers
- Worker: learn-mcp-step-01
- Plan: Workers Free
- Protocol: Streamable HTTP
- Endpoint: https://learn-mcp-step-01.eafridi.workers.dev/mcp

## Tools
1. greet
   - Input: name (string)
   - Returns a friendly greeting.

2. get_time
   - Input: timezone (optional IANA timezone)
   - Returns formatted date/time and ISO 8601 timestamp.
   - Defaults to UTC.

## Verification
- TypeScript typecheck: Passed
- Automated tests: 4 passed
- npm audit: 0 vulnerabilities
- MCP Inspector: Passed
- Public endpoint and tools/list: Passed
- Remote greet execution: Passed
- Remote get_time execution: Passed
- Claude integration: Passed
- ChatGPT integration: Passed

## Evidence
- claude.png
- chatgpt.png (greet tool)
- chatgpt-greet.png
- chatgpt-get-time.png

## Reflections
- What I learned: I learned how to build, deploy, and connect a remote MCP server using TypeScript and Cloudflare Workers.
- What was difficult and how I overcame it: Configuring and debugging the deployment was challenging, but I resolved the issues through testing and documentation.
- What I want to learn next: I want to learn how to design more useful MCP tools and build practical MCP applications.
