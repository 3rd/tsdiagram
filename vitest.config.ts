import { defaultExclude, defineConfig } from "vitest/config";

const EDGE_ROUTING_TEST = "packages/renderer/src/graph/edge-routing.test.ts";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "workspace",
          include: ["packages/**/*.test.{ts,tsx,mjs}"],
          exclude: [...defaultExclude, EDGE_ROUTING_TEST],
        },
      },
      {
        test: {
          name: "edge-routing",
          include: [EDGE_ROUTING_TEST],
          sequence: { groupOrder: 1 },
        },
      },
    ],
  },
});
