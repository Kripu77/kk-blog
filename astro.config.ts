import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config.ts";

export default defineConfig({
  site: site.url,
  trailingSlash: "never",
  build: {
    format: "file",
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      defaultColor: false,
      wrap: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Inter Variable",
      cssVariable: "--font-inter",
      weights: ["400 600"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
      options: { package: "@fontsource-variable/inter" },
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Jetbrains Mono Variable",
      cssVariable: "--font-jetbrains-mono",
      weights: ["400 500"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
      options: { package: "@fontsource-variable/jetbrains-mono" },
    },
  ],
});
