// Common four-wheeled bin sizes, each with its own page (/<litres>-litre-bin-castors/).
// Maximum loads are the manufacturer ratings for typical bins of that size.

export type Bin = {
  litres: number;
  /** Castor wheel size that suits this bin. */
  castor: 160 | 200;
  /** Typical maximum load of a full bin, kg. */
  maxLoad: number;
  /** Where these bins are typically used, for the page copy. */
  uses: string;
  note?: string;
};

export const BINS: Bin[] = [
  { litres: 500, castor: 160, maxLoad: 200, uses: "smaller shops, cafés and offices" },
  { litres: 660, castor: 160, maxLoad: 264, uses: "pubs, restaurants, schools and flats" },
  { litres: 770, castor: 160, maxLoad: 308, uses: "restaurants, care homes and business units" },
  { litres: 1100, castor: 200, maxLoad: 440, uses: "trade waste, supermarkets, hospitals and housing estates" },
  { litres: 1280, castor: 200, maxLoad: 440, uses: "high-volume trade waste and recycling" },
];

export const binHref = (bin: Bin) => `/${bin.litres}-litre-bin-castors/`;

/** Rated load per castor, kg. */
export const castorLoad = (size: 160 | 200) => (size === 160 ? 195 : 205);
