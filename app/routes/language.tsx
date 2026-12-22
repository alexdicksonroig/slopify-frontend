import { isLanguage } from "@app/i18n";
import { Outlet, useParams } from "react-router";
import NotFound from "./not-found";

// Parent of every localized route: "/foo/checkout" is a 404, not a page in language "foo"
export default function Language() {
  const { lang } = useParams();
  return isLanguage(lang) ? <Outlet /> : <NotFound />;
}
