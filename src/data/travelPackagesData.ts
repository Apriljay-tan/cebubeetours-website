export const PHP_TO_USD_RATE = 58;

// ─── Multi-currency support ───────────────────────────────────────
// phpPer1Unit = how many PHP equal 1 unit of that currency
// e.g. 1 USD = 58 PHP, so phpPer1Unit = 58
export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  phpPer1Unit: number;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: "PHP", symbol: "₱",   label: "PHP — Philippine Peso",   phpPer1Unit: 1 },
  { code: "USD", symbol: "$",   label: "USD — US Dollar",          phpPer1Unit: 58 },
  { code: "EUR", symbol: "€",   label: "EUR — Euro",               phpPer1Unit: 63 },
  { code: "GBP", symbol: "£",   label: "GBP — British Pound",      phpPer1Unit: 74 },
  { code: "AUD", symbol: "A$",  label: "AUD — Australian Dollar",  phpPer1Unit: 37 },
  { code: "CAD", symbol: "C$",  label: "CAD — Canadian Dollar",    phpPer1Unit: 43 },
  { code: "SGD", symbol: "S$",  label: "SGD — Singapore Dollar",   phpPer1Unit: 44 },
  { code: "JPY", symbol: "¥",   label: "JPY — Japanese Yen",       phpPer1Unit: 0.39 },
  { code: "KRW", symbol: "₩",   label: "KRW — Korean Won",         phpPer1Unit: 0.043 },
  { code: "CNY", symbol: "¥",   label: "CNY — Chinese Yuan",       phpPer1Unit: 8 },
  { code: "HKD", symbol: "HK$", label: "HKD — Hong Kong Dollar",   phpPer1Unit: 7.4 },
  { code: "MYR", symbol: "RM",  label: "MYR — Malaysian Ringgit",  phpPer1Unit: 13 },
  { code: "INR", symbol: "₹",   label: "INR — Indian Rupee",       phpPer1Unit: 0.69 },
];

export const formatInCurrency = (pricePhp: number, currency: CurrencyOption): string => {
  const converted = Math.ceil(pricePhp / currency.phpPer1Unit);
  return `${currency.symbol}${converted.toLocaleString()}`;
};

export type PackageType = "Joiner" | "Private";
export type PackageDestination =
  | "Cebu City + Mountain"
  | "Oslob + Tumalog + Simala"
  | "Oslob + Sumilon"
  | "Oslob + Sumilon + Tumalog + Simala";

export interface PrivatePackageRate {
  pax: string;
  pricePhp: number;
}

export interface TravelPackage {
  id: number;
  slug: string;
  title: string;
  type: PackageType;
  destination: PackageDestination;
  duration: string;
  packageTypeLabel: string;
  thumb: string;
  featured?: boolean;
  bestSeller?: boolean;
  pricePhp?: number;
  privateRatesPhp?: PrivatePackageRate[];
  inclusions: string[];
  exclusions: string[];
  itinerary: string[];
  optionalActivities?: string[];
  notes?: string[];
}

const buildPerPaxRates = (prices: number[]): PrivatePackageRate[] =>
  prices.map((pricePhp, index) => ({
    pax: `${index + 1} Pax`,
    pricePhp,
  }));

const baseNotes = [
  "Rates are per person (per pax) and subject to date availability.",
  "Final confirmation will be shared after inquiry and schedule validation.",
];

const transportGuideEntranceEnvFee = [
  "Transportation",
  "Local Guide",
  "Entrance Fee",
  "Environmental Fee",
];

export const travelPackages: TravelPackage[] = [
  {
    id: 1,
    slug: "city-mountain-tour",
    title: "City Tour & Mountain Tour",
    type: "Private",
    destination: "Cebu City + Mountain",
    duration: "1 Day",
    packageTypeLabel: "Per Pax Rate",
    thumb: "/assets/img/tour-packages/16.jpg",
    featured: true,
    privateRatesPhp: buildPerPaxRates([6888, 4588, 3998, 3488, 3188, 2988, 2788, 2588, 2388, 2188]),
    itinerary: ["Cebu City route", "Mountain tour route"],
    inclusions: [...transportGuideEntranceEnvFee, "Free Lunch Buffet"],
    exclusions: ["Airfare", "Breakfast"],
    notes: baseNotes,
  },
  {
    id: 2,
    slug: "oslob-whale-shark-tumalog-simala-tour",
    title: "Oslob Whale Shark + Tumalog Falls + Simala Church",
    type: "Private",
    destination: "Oslob + Tumalog + Simala",
    duration: "1 Day",
    packageTypeLabel: "Per Pax Rate",
    thumb: "/assets/img/tour-packages/oslob2.jpg",
    featured: true,
    privateRatesPhp: buildPerPaxRates([7998, 5598, 4888, 4088, 3788, 3488, 3288, 3088, 2988, 2888]),
    itinerary: ["Oslob whale shark activity", "Tumalog Falls visit", "Simala Church stop"],
    inclusions: [...transportGuideEntranceEnvFee, "Free Breakfast"],
    exclusions: ["Airfare", "Lunch"],
    notes: baseNotes,
  },
  {
    id: 3,
    slug: "oslob-whale-shark-sumilon-island-tour",
    title: "Oslob Whale Shark + Sumilon Island",
    type: "Private",
    destination: "Oslob + Sumilon",
    duration: "1 Day",
    packageTypeLabel: "Per Pax Rate",
    thumb: "/assets/img/tour-packages/2.jpg",
    featured: true,
    privateRatesPhp: buildPerPaxRates([8998, 6998, 5998, 5788, 5688, 5388, 5188, 4988, 4788, 4588]),
    itinerary: ["Oslob whale shark activity", "Sumilon Island tour"],
    inclusions: [...transportGuideEntranceEnvFee, "Free Buffet Lunch"],
    exclusions: ["Airfare", "Breakfast"],
    notes: baseNotes,
  },
  {
    id: 4,
    slug: "oslob-sumilon-tumalog-simala-day-tour",
    title: "Oslob Whale Shark + Sumilon + Tumalog + Simala",
    type: "Private",
    destination: "Oslob + Sumilon + Tumalog + Simala",
    duration: "1 Day",
    packageTypeLabel: "Per Pax Rate",
    thumb: "/assets/img/tour-packages/11.jpg",
    featured: true,
    bestSeller: true,
    privateRatesPhp: buildPerPaxRates([8588, 5988, 4788, 4488, 4288, 4088, 3888, 3688, 3488, 3288]),
    itinerary: [
      "Oslob whale shark activity",
      "Sumilon Island tour",
      "Tumalog Falls visit",
      "Simala Church stop",
    ],
    inclusions: [...transportGuideEntranceEnvFee, "Free Breakfast"],
    exclusions: ["Airfare", "Lunch"],
    notes: baseNotes,
  },
];

export const destinationFilters: PackageDestination[] = [
  ...new Set(travelPackages.map((item) => item.destination)),
] as PackageDestination[];

export const convertPhpToUsd = (pricePhp: number) => Math.ceil(pricePhp / PHP_TO_USD_RATE);

export const formatUsdPerPax = (pricePhp: number) => `$${convertPhpToUsd(pricePhp)} / pax`;

export const getLowestPrivatePricePhp = (pkg: TravelPackage) => {
  if (!pkg.privateRatesPhp?.length) {
    return undefined;
  }
  return pkg.privateRatesPhp.reduce(
    (lowest, current) => (current.pricePhp < lowest ? current.pricePhp : lowest),
    pkg.privateRatesPhp[0].pricePhp,
  );
};

export const getCardRateLabelInCurrency = (
  pkg: TravelPackage,
  currency: CurrencyOption,
): string => {
  if (pkg.type === "Joiner" && pkg.pricePhp) {
    return `From ${formatInCurrency(pkg.pricePhp, currency)} / pax`;
  }
  const lowestPhp = getLowestPrivatePricePhp(pkg);
  if (lowestPhp) {
    return `From ${formatInCurrency(lowestPhp, currency)} / pax`;
  }
  return "View Rates";
};

export const getPackageCardRateLabel = (pkg: TravelPackage) => {
  if (pkg.type === "Joiner" && pkg.pricePhp) {
    return `From ${formatUsdPerPax(pkg.pricePhp)}`;
  }

  const lowestPrivatePrice = getLowestPrivatePricePhp(pkg);
  if (lowestPrivatePrice) {
    return `From ${formatUsdPerPax(lowestPrivatePrice)}`;
  }

  return "View Rates";
};

export const packageOptions = travelPackages.map((item) => ({
  slug: item.slug,
  label: item.title,
  type: item.type,
}));
