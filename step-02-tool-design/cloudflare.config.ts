import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-09",
		entrypoint: "src/index.ts",
		env: {
			NOTES: bindings.kv({
				id: "17a7e6869c4b4d56a364090508191715",
			}),
		},
	},
});
