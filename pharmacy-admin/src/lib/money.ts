import { getCountry } from "@/config/countries";

/**
 * Formats an amount in the given country's currency.
 * Decimal places follow ISO 4217 via Intl, so all money in the UI
 * goes through this single function.
 */
export function formatMoney(amount: number, countryCode: string): string {
  const country = getCountry(countryCode);
  return new Intl.NumberFormat(country.locale, {
    style: "currency",
    currency: country.currency,
  }).format(amount);
}
