import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, { defineConfig as defineNimbusConfig } from "@cloudflare/nimbus-docs";
import { groups, site, base } from "./src/guide.json";

const config = defineNimbusConfig({
  site,
  title: "Logseq DB",
  description: "A field guide to Logseq DB graphs, from a first journal entry to a working project.",
  locale: "en",
  agents: { discovery: false },
  github: "https://github.com/logseq/docs/tree/db",
  sidebar: {
    items: ["index", ...groups.map(({ label, directory }) => ({
      label, autogenerate: { directory }
    }))],
  },
});

export default defineConfig({
  base,
  site,
  output: "static",
  session: false,
  vite: { plugins: [tailwindcss()] },
  integrations: [nimbus(config, {
    rules: {
      "nimbus/frontmatter-shape": "error",
      "nimbus/internal-link": "error",
    }
  })],
});
