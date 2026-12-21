import { storeConfig } from "@app/config/store";

function moneyFormatter(currency: string, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency.toUpperCase(),
  });
}

export function formatMoney(
  unitAmount: number,
  currency: string,
  locale = storeConfig.locale,
): string {
  return moneyFormatter(currency, locale).format(unitAmount / 100);
}

export function formatMoneyToParts(
  unitAmount: number,
  currency: string,
  locale = storeConfig.locale,
): Intl.NumberFormatPart[] {
  return moneyFormatter(currency, locale).formatToParts(unitAmount / 100);
}
