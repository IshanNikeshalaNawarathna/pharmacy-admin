/**
 * Country configuration for Phase 01 demo data.
 *
 * Tax rates and district lists are illustrative demo values only.
 * In Phase 02 these move to database-backed, admin-editable configuration.
 * No business rule in components should depend on a specific country code.
 */
export interface CountryConfig {
  code: string;
  name: string;
  currency: string;
  locale: string;
  taxRate: number;
  districts: string[];
}

export const COUNTRIES: CountryConfig[] = [
  {
    code: "LK",
    name: "Sri Lanka",
    currency: "LKR",
    locale: "en-LK",
    taxRate: 0.08,
    districts: ["Colombo", "Gampaha", "Kandy", "Kurunegala", "Galle"],
  },
  {
    code: "IN",
    name: "India",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.12,
    districts: ["Chennai", "Bengaluru Urban", "Mumbai Suburban", "Pune"],
  },
  {
    code: "GB",
    name: "United Kingdom",
    currency: "GBP",
    locale: "en-GB",
    taxRate: 0,
    districts: ["Greater London", "Manchester", "Birmingham"],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    currency: "AED",
    locale: "en-AE",
    taxRate: 0.05,
    districts: ["Dubai", "Abu Dhabi", "Sharjah"],
  },
];

export const DEFAULT_COUNTRY_CODE = "LK";

export function getCountry(code: string): CountryConfig {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}
