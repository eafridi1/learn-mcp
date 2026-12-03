import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const handler = createMcpHandler(() => {
  const server = new McpServer({
    name: "hello-world-mcp",
    version: "1.0.0",
  });

  server.registerTool(
    "greet",
    {
      title: "Greet",
      description: "Generate a friendly greeting for a person.",
      inputSchema: z.object({
        name: z.string(),
      }),
    },
    async ({ name }) => ({
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Welcome to the Hello World Remote MCP server.`,
        },
      ],
    }),
  );

  server.registerTool(
    "get_time",
    {
      title: "Get Current Time",
      description:
        "Get the current date and time, optionally for an IANA timezone.",
      inputSchema: z.object({
        timezone: z.string().optional(),
      }),
    },
    async ({ timezone }) => {
      const timeZone = timezone ?? "UTC";
      const now = new Date();

      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone,
        }).format(now);

        return {
          content: [
            {
              type: "text",
              text: `Current time in ${timeZone}: ${formatted}\nISO 8601: ${now.toISOString()}`,
            },
          ],
        };
      } catch {
        return {
          content: [
            {
              type: "text",
              text: `Invalid IANA timezone: ${timeZone}`,
            },
          ],
          isError: true,
        };
      }
    },
  );

  return server;
});

export default {
  fetch: handler,
};
