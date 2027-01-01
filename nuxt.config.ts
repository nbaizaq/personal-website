import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["@nuxt/image"],
  image: {
    dir: "assets/img",
    quality: 75,
    format: ["webp"],
    densities: [1, 2],
  },
  css: ["~/assets/css/main.css"],
  // ipxStatic (used with nitro.static) pre-renders images at build time but has no
  // dev server handler — enable runtime ipx in development so /_ipx/* resolves locally.
  $development: {
    nitro: {
      static: false,
    },
  },
  nitro: {
    static: true,
    prerender: {
      crawlLinks: true,
      routes: [
        "/cv-data.json",
        "/swimming-data.json",
        "/activities",
        "/activities/swimming",
      ],
    },
  },
  app: {
    head: {
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      meta: [{ name: "theme-color", content: "#f3eee4" }],
      link: [
        { rel: "icon", href: "/favicon.ico", sizes: "48x48 32x32 16x16" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/icons/favicon-16x16.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/icons/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "48x48",
          href: "/icons/favicon-48x48.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "96x96",
          href: "/icons/favicon-96x96.png",
        },
        { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon.svg" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,460;0,9..144,560;1,9..144,460;1,9..144,560&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap",
          rel: "stylesheet",
        },
      ],
    },
  },
  runtimeConfig: {
    public: {
      baseUrl: "https://nbaizaq.xyz",
      email: "n.baizakof@gmail.com",
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
