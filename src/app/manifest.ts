import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cihangir Ev Yemekleri & Pide",
    short_name: "Cihangir Ev Yemekleri",
    description:
      "Cihangir'de tencere yemeği ve taş fırın pidesi. Menüyü on dilde okuyun, sofranızı kurun, telefonla söyleyin, gelip alın.",
    start_url: "/tr",
    display: "standalone",
    background_color: "#F6F1E7",
    theme_color: "#F6F1E7",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
