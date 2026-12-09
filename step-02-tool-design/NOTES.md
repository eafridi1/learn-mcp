# Step 02 — Tool Design

## Live MCP Server

**Endpoint:** https://learn-mcp-step-02.eafridi.workers.dev/mcp

**Worker:** `learn-mcp-step-02`

**Storage:** Cloudflare KV (`NOTES` namespace)

## Implemented Tools

This MCP server provides four customer-note management tools:

| Tool | Purpose |
|---|---|
| `list_notes` | Lists saved customer notes with summaries and pagination. |
| `get_note` | Retrieves the complete details of a note by ID. |
| `create_note` | Creates a customer note with account, contact, content, and optional follow-up date. |
| `delete_note` | Deletes an existing customer note by ID. |

## Tool Design

The tools use descriptive names, clear descriptions, validated input schemas, and structured outputs.

Important design considerations include:

- Required fields and sensible length limits.
- Calendar-date validation for follow-up dates.
- Helpful, recoverable errors when a note does not exist.
- Read-only and destructive tool annotations.
- Explicit instructions to treat customer-provided fields as untrusted data.
- Human-readable responses alongside structured content.

See [DESIGN-COMPARISON.md](./DESIGN-COMPARISON.md) for the comparison between poor and improved tool design.

## Persistence

Customer notes are stored in Cloudflare KV rather than global in-memory state.

The implementation was tested for creation, retrieval, listing, pagination, and deletion. Persistence was also verified against the deployed Worker across separate requests.

## Verification

- TypeScript typecheck: passed.
- Automated tests: **7 passed**.
- Cloudflare Worker deployment: successful.
- Public MCP endpoint: verified.
- `list_notes`: verified against the deployed server.
- `get_note`: verified against the deployed server.
- `create_note` and `delete_note`: tested successfully.
- Claude integration: successful.
- ChatGPT integration: successful.

## Evidence

- `claude.png` — Claude creating and retrieving customer notes.
- `chatgpt.png` — ChatGPT MCP tool selection and customer-note retrieval.
- `chatgpt-2.png` — Additional ChatGPT retrieval evidence.

Two ChatGPT screenshots were retained because the complete response and tool evidence could not be captured legibly in one screenshot.

## Reflections

1. I learned that effective MCP tools need clear names, descriptions, input validation, useful outputs, and meaningful error handling.
2. I learned how Cloudflare KV provides persistent storage for a stateless MCP Worker across separate requests.
3. The most difficult issue was resolving the missing MCP SDK peer dependency in the Vitest environment and verifying that the improved tool responses worked after redeployment.
