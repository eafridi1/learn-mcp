import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "learn-mcp-step-01",
		compatibilityDate: "2026-11-28",
		entrypoint: "src/index.ts",
	},
});
