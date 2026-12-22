import { storeConfig } from "@app/config/store";
import { redirect } from "react-router";

// Redirects "/" to the default language in the browser. A server loader would make
// the build fail, because the SPA fallback page is also rendered from "/".
export function clientLoader() {
  return redirect(`/${storeConfig.defaultLanguage}`);
}

export function HydrateFallback() {
  return null;
}

export default function Home() {
  return null;
}
