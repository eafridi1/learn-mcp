
import { env, SELF } from "cloudflare:test";
import { beforeEach, describe, expect, it } from "vitest";

const headers = {
  "Content-Type": "application/json",
  Accept: "application/json, text/event-stream",
};

async function callTool(
  name: string,
  args: Record<string, unknown> = {},
  id = 1,
) {
  const response = await SELF.fetch("http://example.com/mcp", {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });

  const body = await response.text();
  const dataLine = body.split("\n").find((line) => line.startsWith("data: "));

  if (!dataLine) {
    throw new Error(`MCP response did not contain data: ${body}`);
  }

  return {
    status: response.status,
    result: JSON.parse(dataLine.slice(6)),
    body,
  };
}

describe("Stockroom Notes MCP Worker", () => {
  beforeEach(async () => {
    const page = await env.NOTES.list({ prefix: "note:" });

    await Promise.all(
      page.keys.map((key) => env.NOTES.delete(key.name)),
    );
  });

  it("registers all four notes tools", async () => {
    const response = await SELF.fetch("http://example.com/mcp", {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: {},
      }),
    });

    expect(response.status).toBe(200);

    const body = await response.text();

    expect(body).toContain("list_notes");
    expect(body).toContain("get_note");
    expect(body).toContain("create_note");
    expect(body).toContain("delete_note");
    expect(body).not.toContain('"name":"greet"');
    expect(body).not.toContain('"name":"get_time"');
    expect(body).toContain("untrusted data");
  });

  it("creates a note and retrieves its full details", async () => {
    const created = await callTool("create_note", {
      account_name: "Karachi Foods",
      contact_name: "Ali",
      content: "Wants a price list on Friday",
      follow_up_date: "2026-12-11",
    });

    expect(created.status).toBe(200);
    expect(created.result.result.isError).toBeUndefined();

    const note = created.result.result.structuredContent.note;

    expect(note.id).toBeTruthy();
    expect(note.account_name).toBe("Karachi Foods");
    expect(note.contact_name).toBe("Ali");
    expect(note.content).toBe("Wants a price list on Friday");
    expect(note.follow_up_date).toBe("2026-12-11");
    expect(note.created_at).toBeTruthy();

    const retrieved = await callTool("get_note", {
      id: note.id,
    });

    expect(retrieved.status).toBe(200);
    expect(retrieved.result.result.structuredContent.note).toEqual(note);
  });

  it("lists saved notes with summaries and pagination information", async () => {
    await callTool("create_note", {
      account_name: "Karachi Foods",
      content: "Requested a price list",
    });

    const listed = await callTool("list_notes");

    expect(listed.status).toBe(200);

    const output = listed.result.result.structuredContent;

    expect(output.notes).toHaveLength(1);
    expect(output.notes[0].account_name).toBe("Karachi Foods");
    expect(output.notes[0].summary).toBe("Requested a price list");
    expect(output.notes[0].id).toBeTruthy();
    expect(output.next_cursor).toBeNull();
  });

  it("paginates through multiple pages of notes", async () => {
    for (let i = 1; i <= 3; i++) {
      await callTool("create_note", {
        account_name: `Account ${i}`,
        content: `Note ${i}`,
      });
    }

    const firstPage = await callTool("list_notes", { limit: 2 });
    const firstOutput = firstPage.result.result.structuredContent;

    expect(firstOutput.notes).toHaveLength(2);
    expect(firstOutput.next_cursor).toBeTruthy();

    const secondPage = await callTool("list_notes", {
      limit: 2,
      cursor: firstOutput.next_cursor,
    });
    const secondOutput = secondPage.result.result.structuredContent;

    expect(secondOutput.notes).toHaveLength(1);
    expect(secondOutput.next_cursor).toBeNull();

    const allIds = [
      ...firstOutput.notes.map((note: { id: string }) => note.id),
      ...secondOutput.notes.map((note: { id: string }) => note.id),
    ];

    expect(new Set(allIds).size).toBe(3);
  });

  it("deletes an existing note", async () => {
    const created = await callTool("create_note", {
      account_name: "Karachi Foods",
      content: "Delete this test note",
    });

    const id = created.result.result.structuredContent.note.id;

    const deleted = await callTool("delete_note", { id });

    expect(deleted.status).toBe(200);
    expect(deleted.result.result.structuredContent).toEqual({
      deleted: true,
      id,
      account_name: "Karachi Foods",
    });

    const retrieved = await callTool("get_note", { id });

    expect(retrieved.result.result.isError).toBe(true);
    expect(retrieved.body).toContain("was not found");
  });

  it("returns a recoverable error for a missing note ID", async () => {
    const response = await callTool("get_note", {
      id: "missing-note-id",
    });

    expect(response.status).toBe(200);
    expect(response.result.result.isError).toBe(true);
    expect(response.body).toContain("was not found");
    expect(response.body).toContain("list_notes");
  });

  it("rejects an invalid calendar date with a helpful error", async () => {
    const response = await callTool("create_note", {
      account_name: "Karachi Foods",
      content: "Test invalid date",
      follow_up_date: "2026-02-30",
    });

    expect(response.status).toBe(200);
    expect(response.result.result.isError).toBe(true);
    expect(response.body).toContain("real calendar date");
  });
});
