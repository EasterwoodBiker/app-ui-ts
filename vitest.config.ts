import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

export default defineConfig({
  // app-i18n-ts is a peer dependency: here it is the sibling checkout.
  resolve: { alias: { "app-i18n-ts": fileURLToPath(new URL("../app-i18n-ts/dist/index.js", import.meta.url)) } },
});
