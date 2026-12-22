import { AgeVerificationDialog } from "@app/components/age-verification-dialog";
import { CookieBanner } from "@app/components/cookie-banner";
import { PageTitle } from "@app/components/page-title";
import { storeConfig } from "@app/config/store";
import {
  getLanguageFromPath,
  isLanguage,
  LanguageProvider,
  useTranslate,
} from "@app/i18n";
import { get } from "@app/lib/api";
import { CartProvider } from "@app/lib/context/cart.context";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteLoaderData,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://js.stripe.com" },
  { rel: "preconnect", href: "https://api.stripe.com" },
];

// Runs at build time, so the language list is baked into every page
export async function loader() {
  const { supportedLanguages } = await get<{
    supportedLanguages: { code: string; label: string }[];
  }>("site-settings");
  return {
    languageOptions: supportedLanguages.flatMap(({ code, label }) =>
      isLanguage(code) ? [{ label, value: code }] : [],
    ),
  };
}

export function Layout({ children }: { children: React.ReactNode }) {
  const data = useRouteLoaderData<typeof loader>("root");
  const { pathname } = useLocation();

  return (
    <html lang={getLanguageFromPath(pathname)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <LanguageProvider languageOptions={data?.languageOptions ?? []}>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default function App() {
  return (
    <>
      <Outlet />
      <CookieBanner />
      {storeConfig.ageVerification && <AgeVerificationDialog />}
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const t = useTranslate();
  let message = t("error.oops");
  let details = t("error.unexpected");
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : t("error.generic");
    details =
      error.status === 404 ? t("error.not-found") : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="container mx-auto px-page-gap py-16">
      <PageTitle>{message}</PageTitle>
      <p className="mt-3 text-base">{details}</p>
      {stack && (
        <pre className="mt-8 w-full overflow-x-auto p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
