import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

import "./shared/types/env";

export default defineNuxtConfig({
  compatibilityDate: "2026-09-02",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@pinia/nuxt"],
  build: {
    transpile: ["vuetify"],
  },
  vite: {
    plugins: [
      vuetify({ autoImport: true }),
    ],
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  eslint: {
    config: {
      standalone: false,
    },
  },
});
