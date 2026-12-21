import { formatMoney, formatMoneyToParts } from "@app/lib/currency";
import { cn } from "@library";

const LARGE_PARTS = new Set(["integer", "group", "minusSign"]);

type DisplayPriceProps = {
  unitAmount: number;
  currency: string;
  className?: string;
};

export function DisplayPrice({
  unitAmount,
  currency,
  className,
}: DisplayPriceProps) {
  const parts = formatMoneyToParts(unitAmount, currency)
    .filter((part) => part.type !== "literal")
    .map((part, position) => ({ ...part, position }));

  return (
    <p className={cn("font-bold leading-none", className)}>
      <span className="sr-only">{formatMoney(unitAmount, currency)}</span>
      <span aria-hidden="true" className="inline-flex items-start">
        {parts.map((part) => (
          <span
            key={part.position}
            className={cn(
              "[text-box:trim-both_cap_alphabetic]",
              !LARGE_PARTS.has(part.type) && "text-[0.45em]",
            )}
          >
            {part.value}
          </span>
        ))}
      </span>
    </p>
  );
}
