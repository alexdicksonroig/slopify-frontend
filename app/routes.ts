import {
  index,
  layout,
  type RouteConfig,
  route,
} from "@react-router/dev/routes";

export default [
  ...(process.env.NODE_ENV === "development"
    ? [route("dev/coreui", "routes/dev/coreui.tsx")]
    : []),
  layout("./layouts/header.tsx", [
    // "/" redirects to the default language; every other URL starts with one
    index("routes/home.tsx"),
    route(":lang", "routes/language.tsx", [
      index("routes/variants.tsx"),
      route("product/:id/:variantId", "routes/product/product.tsx"),
      route("checkout", "routes/checkout.tsx"),
      route("return", "routes/return.tsx"),
    ]),
    route("*", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig;
