import type { Config } from "@react-router/dev/config";
import { loadEnv } from "vite";

const env = loadEnv("production", process.cwd(), "");

async function getFromApi<T>(path: string): Promise<T> {
  const apiUrl = process.env.VITE_API_URL ?? env.VITE_API_URL;
  if (!apiUrl) {
    throw new Error("VITE_API_URL is required to generate pages");
  }

  const response = await fetch(new URL(path, apiUrl));
  if (!response.ok) {
    throw new Error(
      `Unable to load ${path} for SSG: ${response.status} ${response.statusText}`,
    );
  }
  return (await response.json()) as T;
}

export default {
  // Generate HTML and route data at build time; no runtime server is required.
  ssr: false,
  async prerender() {
    const [variants, { supportedLanguages }] = await Promise.all([
      getFromApi<{ id: number; productId: number }[]>("variants"),
      getFromApi<{ supportedLanguages: { code: string }[] }>("site-settings"),
    ]);

    const paths = [
      "",
      "/checkout",
      "/return",
      ...variants.map(({ id, productId }) => `/product/${productId}/${id}`),
    ];

    // "/" is a redirect to the default language; every page exists once per language
    return [
      "/",
      ...supportedLanguages.flatMap(({ code }) =>
        paths.map((path) => `/${code}${path}`),
      ),
    ];
  },
} satisfies Config;
