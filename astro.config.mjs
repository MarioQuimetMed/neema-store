// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // TODO: reemplazar por el dominio real (lo usan sitemap y las URLs canónicas)
  site: "https://neema.com.bo",

  // Permite abrir el dev server por un túnel (cloudflared tunnel --url
  // http://localhost:4321) para probar en el celular. Solo afecta a dev/preview.
  server: {
    allowedHosts: [".trycloudflare.com"],
  },
  output: "static",
  integrations: [
    react(),
    // Las páginas con `noindex` no van en el sitemap.
    sitemap({ filter: (page) => !/\/(buscar|bolsa)\/?$/.test(page) }),
  ],

  env: {
    schema: {
      PUBLIC_API_URL: envField.string({
        context: "client",
        access: "public",
        default: "http://localhost:3000/api",
      }),
      PUBLIC_USE_MOCKS: envField.boolean({
        context: "client",
        access: "public",
        default: true,
      }),
      PUBLIC_WHATSAPP_NUMBER: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },

  image: {
    // Las fotos vienen de R2 y su dominio lo decide el backend (R2_PUBLIC_URL).
    // El sitio es estático: esto solo se usa en el build (docs/adr/0003).
    remotePatterns: [{ protocol: "https" }],
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
