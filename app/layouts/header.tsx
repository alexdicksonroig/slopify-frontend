import { CartDrawer } from "@app/components/cart-drawer";
import { LanguageSelect } from "@app/components/language-select";
import { storeConfig } from "@app/config/store";
import { useLanguage, useTranslate } from "@app/i18n";
import { getCartItemCountUseCase } from "@app/lib/cart/application/get-cart-item-count.use-case";
import { useCart } from "@app/lib/context/cart.context";
import { formatMoney } from "@app/lib/currency";
import { SearchForm } from "@app/routes/variants/components/SearchForm";
import { Badge, Button, cn, Icon } from "@library";
import { useEffect, useId, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import Footer from "./footer";

export default function Example() {
  const t = useTranslate();
  const { localizePath } = useLanguage();
  const { cart, isCartOpen: cartOpen, openCart, closeCart } = useCart();
  const isVariantsPage = useLocation().pathname === localizePath("/");
  const searchPanelId = useId();
  const [searchOpen, setSearchOpen] = useState(false);
  const [showFirstText, setShowFirstText] = useState(true);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const handleCartClick = openCart;

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirstText((prev) => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const cartItemCount = getCartItemCountUseCase.execute(cart);

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={cn(
          "relative",
          showAnnouncement ? "bg-neutral-950" : "bg-white",
        )}
      >
        <title>{storeConfig.name}</title>
        {showAnnouncement && (
          <div className="relative flex min-h-[42px] items-center overflow-hidden px-12 text-sm text-white">
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center px-12 text-center transition-all duration-100 ease-linear visible opacity-100",
                { "invisible opacity-0": !showFirstText },
              )}
            >
              <p className="whitespace-nowrap leading-tight">
                {t("header.delivery", {
                  amount: formatMoney(
                    storeConfig.freeShippingThresholdInCents,
                    storeConfig.currency,
                  ),
                })}
              </p>
            </div>
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center px-12 text-center transition-all duration-100 ease-linear visible opacity-100",
                { "invisible opacity-0": showFirstText },
              )}
            >
              <p className="whitespace-nowrap leading-tight">
                {t("header.tax")}
              </p>
            </div>
            <LanguageSelect className="absolute left-page-gap z-10 hidden text-white hover:text-white sm:inline-flex" />
            <Button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              variant="ghost"
              size="icon"
              className="absolute right-page-gap text-white hover:bg-white/10 hover:text-white"
            >
              <Icon icon="x" size="sm" />
              <span className="sr-only">{t("header.close-announcement")}</span>
            </Button>
          </div>
        )}
        <nav
          aria-label={t("header.top")}
          className={cn("border-b border-neutral-200 bg-white", {
            "rounded-t-xl": showAnnouncement,
          })}
        >
          <div className="flex h-14 items-center px-page-gap">
            <div className="flex items-center">
              {/* Logo */}
              <Link
                to={localizePath("/")}
                className="inline-flex h-12 w-auto items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <span className="sr-only">{t("header.company")}</span>
                <img alt="" src={storeConfig.logoUrl} className="h-10 w-auto" />
              </Link>
            </div>

            <div className="ml-3 flex flex-1 items-center justify-end">
              {isVariantsPage && (
                <Button
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-expanded={searchOpen}
                  aria-controls={searchPanelId}
                  variant="ghost"
                  size="icon"
                >
                  <Icon icon="search" size="lg" />
                  <span className="sr-only">{t("header.search")}</span>
                </Button>
              )}
              {/* Disabled for now
              <div
                className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end
                  lg:space-x-6"
              >
                <a
                  href="/"
                  className="text-sm lg:text-lg font-medium text-neutral-700 hover:text-neutral-800"
                >
                  Create account
                </a>
                <a
                  href="/"
                  className="text-sm lg:text-lg font-medium text-neutral-700 hover:text-neutral-800 flex items-center gap-1"
                >
                  Sign in
                  <Icon icon="arrow-right" size="sm" />
                </a>
              </div>

              <div className="hidden lg:ml-8 lg:flex">
                <a
                  href="/"
                  className="flex items-center text-neutral-700 hover:text-neutral-800"
                >
                  <img
                    alt=""
                    src="https://tailwindcss.com/plus-assets/img/flags/flag-canada.svg"
                    className="block h-auto w-5 shrink-0"
                  />
                  <span className="ml-3 block text-sm lg:text-lg font-medium">CAD</span>
                  <span className="sr-only">, change currency</span>
                </a>
              </div>
              */}
              {/* Cart */}
              <div className="flex items-center md:ml-4">
                <Button
                  onClick={handleCartClick}
                  aria-haspopup="dialog"
                  aria-expanded={cartOpen}
                  variant="ghost"
                  size="icon"
                  className="relative"
                >
                  <Icon icon="shopping-bag" size="lg" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -bottom-0.5 -left-0.5 bg-red-600">
                      {cartItemCount}
                    </Badge>
                  )}
                  <span className="sr-only">{t("header.cart")}</span>
                </Button>
              </div>
            </div>
          </div>
          {isVariantsPage && searchOpen && (
            <div id={searchPanelId} className="px-page-gap py-3 sm:py-4">
              <SearchForm onClose={() => setSearchOpen(false)} />
            </div>
          )}
        </nav>
      </header>
      {/* No shared padding: each route applies px-page-gap itself so banners and grids can go full-bleed */}
      <main className="flex min-h-[calc(100svh-5.5rem)] flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </div>
  );
}
