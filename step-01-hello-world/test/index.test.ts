import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

describe("Hello World MCP Worker", () => {
  it("registers both MCP tools", async () => {
    const response = await SELF.fetch("http://example.com/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: {},
      }),
    });

    expect(response.status).toBe(200);

    const body = await response.text();

    expect(body).toContain("greet");
    expect(body).toContain("get_time");
  });

  it("handles 20 concurrent greeting requests independently", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `User-${i + 1}`);

    const responses = await Promise.all(
      names.map(async (name, index) => {
        const response = await SELF.fetch("http://example.com/mcp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json, text/event-stream",
          },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: index + 1,
            method: "tools/call",
            params: {
              name: "greet",
              arguments: { name },
            },
          }),
        });

        expect(response.status).toBe(200);
        return response.text();
      }),
    );

    responses.forEach((body, index) => {
      expect(body).toContain(`Hello, ${names[index]}!`);
    });
  });

  it("returns the current time in a valid timezone", async () => {
    const response = await SELF.fetch("http://example.com/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 22,
        method: "tools/call",
        params: {
          name: "get_time",
          arguments: { timezone: "Asia/Karachi" },
        },
      }),
    });

    expect(response.status).toBe(200);

    const body = await response.text();

    expect(body).toContain("Current time in Asia/Karachi:");
    expect(body).toContain("ISO 8601:");
  });

  it("rejects an invalid timezone", async () => {
    const response = await SELF.fetch("http://example.com/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 23,
        method: "tools/call",
        params: {
          name: "get_time",
          arguments: { timezone: "Invalid/Zone" },
        },
      }),
    });

    expect(response.status).toBe(200);

    const body = await response.text();

    expect(body).toContain("Invalid IANA timezone: Invalid/Zone");
  });
});
