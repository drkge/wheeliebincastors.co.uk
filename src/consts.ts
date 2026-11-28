// Global site data. Anything that appears both as visible copy and in
// structured data lives here so the two can't drift apart.

export const SITE_URL = "https://wheeliebincastors.co.uk";

export const SITE_TITLE = "Wheelie Bin Castors";
export const SITE_TAGLINE = "160mm & 200mm Bin Castors";
export const SITE_DESCRIPTION =
  "160mm and 200mm replacement castors for four-wheeled wheelie bins and trade waste containers: braked, non-brake and towing. Call or email for a price.";

/** Default social sharing card. 1200x630, lives in `public/`. */
export const OG_IMAGE = {
  src: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Wheelie Bin Castors — replacement castors for four-wheeled bins",
};

export const BUSINESS = {
  name: "Wheelie Bin Castors",
  legalName: "Caledonia Containers Limited",
  email: "dustybinsuk@outlook.com",
  /** As a UK visitor would read it. */
  telephoneDisplay: "07949 228123",
  /** E.164, for tel: links and structured data. */
  telephoneIntl: "+447949228123",
  address: {
    street: "3 Irvine Road, Lugton Bridge",
    locality: "Lugton",
    region: "Ayrshire",
    postalCode: "KA3 4ED",
    country: "GB",
  },
  /** Address as display lines, for the contact section and footer. */
  addressLines: ["c/o Caledonia Containers Ltd", "3 Irvine Road", "Lugton Bridge", "Lugton, Ayrshire", "KA3 4ED"],
  companyNumber: "SC737857",
  vatNumber: "517282393",
  parent: { name: "Caledonia Containers", href: "https://caledoniacontainers.co.uk/" },
};

export const TEL_HREF = `tel:${BUSINESS.telephoneIntl}`;
export const MAILTO_HREF = `mailto:${BUSINESS.email}`;

/** The group's websites, linked from the footer. */
export const OUR_SITES = [
  { name: "Skip Bits", href: "https://skipbits.co.uk/", blurb: "Skip and container parts, lids and bin spares" },
  { name: "Dusty Bins", href: "https://dustybins.co.uk/", blurb: "Recycling bins, litter bins and wheelie bins" },
  { name: "Caledonia Containers", href: "https://caledoniacontainers.co.uk/", blurb: "Skip and container manufacturing and repairs" },
  { name: "Britannia IoT", href: "https://britanniaiot.co.uk/", blurb: "Smart bin sensors and waste collection software" },
];
