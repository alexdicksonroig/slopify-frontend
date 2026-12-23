import { DisplayPrice } from "@app/components/display-price";
import { useLanguage, useTranslate } from "@app/i18n";
import { localize } from "@app/lib/localized-text";
import type { Product } from "@app/lib/product";
import type { Variant } from "@app/lib/variant";
import { VariantCartAction } from "@app/routes/variants/components/VariantCartAction";
import { cn } from "@library";
import { Link } from "react-router";

type VariantCardProps = {
  product: Product;
  variant: Variant;
  className?: string;
};

export function VariantCard({ product, variant, className }: VariantCardProps) {
  const t = useTranslate();
  const { language, localizePath } = useLanguage();
  const { unitAmount, currency } = variant;
  const isAvailable = unitAmount !== null && currency !== null;
  const isSoldOut = isAvailable && variant.stock < 1;

  return (
    <article className={cn("group min-w-0", className)}>
      <div className="relative">
        <Link
          className="block overflow-hidden rounded"
          to={localizePath(`/product/${product.id}/${variant.id}`)}
        >
          {variant.thumbnailUrl ? (
            <img
              alt={product.name}
              src={variant.thumbnailUrl}
              className="aspect-[4/5] w-full bg-neutral-50 object-contain transition-transform duration-500 ease-out lg:hover:scale-105 motion-reduce:transition-none"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded bg-neutral-100 px-4 text-sm text-neutral-500">
              {t("product.no-thumbnail")}
            </div>
          )}
        </Link>
        <VariantCartAction product={product} variant={variant} />
        {isSoldOut && (
          <span className="absolute right-3 bottom-3 rounded-full bg-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-700">
            {t("product.out-of-stock")}
          </span>
        )}
      </div>
      <div className="block p-page-gap">
        <h3 className="truncate text-base font-medium text-neutral-950 sm:text-lg">
          {product.name}
        </h3>
        <p className="mt-0.5 truncate text-xs text-neutral-500 sm:text-sm">
          {variant.selections
            .map(({ value }) => localize(value.label, language))
            .join(", ")}
        </p>
        {isAvailable ? (
          <DisplayPrice
            unitAmount={unitAmount}
            currency={currency}
            className="mt-2 text-xl text-neutral-950 sm:text-2xl"
          />
        ) : (
          <p className="mt-1 text-sm font-semibold leading-8 text-neutral-950 sm:text-base">
            {t("product.unavailable")}
          </p>
        )}
      </div>
    </article>
  );
}
