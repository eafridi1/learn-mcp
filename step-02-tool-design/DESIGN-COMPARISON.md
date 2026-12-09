# Tool Design Comparison

| Design aspect | Poor tool: `save` | Improved toolset |
|---|---|---|
| Naming | Vague; purpose is unclear | `create_note`, `get_note`, `list_notes`, `delete_note` describe specific actions |
| Description | Missing | Explains when and why each tool should be used |
| Input schema | Optional, unbounded `data` string | Explicit required fields, limits, and date format |
| Output | Generic "Done" | Structured data plus a readable summary |
| Errors | No useful recovery guidance | Identifies missing notes and explains the next action |
| Safety | No indication of destructive behavior | Read-only and destructive annotations |
| Storage | No meaningful persistence | Cloudflare KV stores notes across requests |

## Conclusion

Good tool design helps the model select the correct operation, provide valid inputs, interpret results, and recover from errors. Clear names, descriptions, schemas, structured outputs, and annotations make tools more predictable and safer.
