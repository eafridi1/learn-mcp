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
- chatgpt-greet.png
- chatgpt-get-time.png
