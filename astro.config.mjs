import { defineConfig, fontProviders } from "astro/config";

import node from "@astrojs/node";
const pairing = ["Unica One", "Karla"];

// https://astro.build/config
export default defineConfig({
  server: {
    port: 3000,
  },

  fonts: [
    {
      name: pairing[0],
      cssVariable: "--font-header",
      provider: fontProviders.google(),
      weights: [300, 400, 500, 600, 700, 800],
      styles: ["normal"],
    },
    {
      name: pairing[1],
      cssVariable: "--font-base",
      provider: fontProviders.google(),
      weights: [300, 400, 500, 600, 700, 800],
      styles: ["normal"],
    },
  ],

  adapter: node({
    mode: "standalone",
  }),
});
