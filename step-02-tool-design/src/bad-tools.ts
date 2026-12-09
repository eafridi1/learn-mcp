import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

export function registerBadTool(server: McpServer) {
  server.registerTool(
    "save",
    {
      inputSchema: z.object({
        data: z.string().optional(),
      }),
    },
    async ({ data }) => {
      await Promise.resolve(data);

      return {
        content: [
          {
            type: "text",
            text: "Done",
          },
        ],
      };
    },
  );
}
