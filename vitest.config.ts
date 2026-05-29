import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
  },
  resolve: {
    alias: {
      "../../data/catalog.snapshot.json": "/Users/alexanderdeibel/fintutto-de/data/catalog.snapshot.json",
    },
  },
});
