// The castor range. Every product page, the home page grid, the size guide and
// the structured data are built from this list, so edit it here only.

import type { ImageMetadata } from "astro";
import swivel from "@/assets/castors/swivel-castor.jpg";
import swivelBrake from "@/assets/castors/swivel-castor-brake.jpg";
import towing from "@/assets/castors/towing-castor.jpg";
import towingBrake from "@/assets/castors/towing-castor-brake.jpg";

export type Castor = {
  /** Page URL: /castors/<id>/. Don't change once live. */
  id: string;
  code: string;
  name: string;
  /** One line for cards and the meta description. */
  summary: string;
  size: 160 | 200;
  brake: boolean;
  towing: boolean;
  /** Bin sizes it suits, in litres, for the size guide. */
  bins: string;
  image?: ImageMetadata;
  /** True when the photo is a similar castor, not this exact part; shows an "Illustrative image" caption. */
  illustrative?: boolean;
  /** Spec rows shown on the product page. Leave out anything not confirmed. */
  specs: [string, string][];
  description: string[];
};

const common: [string, string][] = [
  ["Fitting", "Swivel top plate, 135 × 110 mm"],
  ["Wheel", "Black rubber tyre on a pressed steel centre"],
  ["Bearing", "Roller bearing"],
  ["Housing", "Zinc-plated pressed steel"],
];

export const CASTORS: Castor[] = [
  {
    id: "160mm-castor-non-brake",
    code: "C160S2",
    name: "160mm Swivel Castor, Non-Brake",
    summary: "Swivel castor for 400 to 820 litre four-wheeled bins. 195 kg load per castor.",
    size: 160,
    brake: false,
    towing: false,
    bins: "400–820 litres",
    image: swivel,
    specs: [["Wheel diameter", "160 mm"], ["Tread width", "40 mm"], ["Load capacity", "195 kg per castor"], ...common, ["Brake", "No"]],
    description: [
      "A free-swivelling 160mm castor for four-wheeled wheelie bins and trade waste containers from 400 to 820 litres, including the common 660 and 770 litre sizes.",
      "The black rubber tyre runs quietly on pavements and yards,, on a pressed steel centre in a zinc-plated housing.",
    ],
  },
  {
    id: "160mm-castor-braked",
    code: "C160S1",
    name: "160mm Swivel Castor, Braked",
    summary: "Braked swivel castor for 400 to 820 litre bins, so the bin stays put. 195 kg load.",
    size: 160,
    brake: true,
    towing: false,
    bins: "400–820 litres",
    image: swivelBrake,
    specs: [["Wheel diameter", "160 mm"], ["Tread width", "40 mm"], ["Load capacity", "195 kg per castor"], ...common, ["Brake", "Yes"]],
    description: [
      "A 160mm swivel castor with a foot brake, for four-wheeled bins from 400 to 820 litres. Pair it with non-brake castors so the bin can be parked safely on a slope or at the kerb.",
      "Same rubber tyre, steel centre and 135 × 110 mm top plate as the non-brake version, so the two match on one bin.",
    ],
  },
  {
    id: "200mm-castor-non-brake",
    code: "C200S2B",
    name: "200mm Swivel Castor, Non-Brake",
    summary: "Larger swivel castor for 820 to 1280 litre bins, including 1100 litre trade bins. 205 kg load per castor.",
    size: 200,
    brake: false,
    towing: false,
    bins: "820–1280 litres",
    image: swivel,
    specs: [["Wheel diameter", "200 mm"], ["Tread width", "49 mm"], ["Load capacity", "205 kg per castor"], ...common, ["Brake", "No"]],
    description: [
      "A free-swivelling 200mm castor for the largest four-wheeled bins, from 820 to 1280 litres, including standard 1100 litre trade waste containers.",
      "The bigger wheel and wider 49mm tread roll more easily over kerbs and rough ground when the bin is full.",
    ],
  },
  {
    id: "200mm-castor-braked",
    code: "C200S1B",
    name: "200mm Swivel Castor, Braked",
    summary: "Braked swivel castor for 820 to 1280 litre bins, including 1100 litre trade bins. 205 kg load per castor.",
    size: 200,
    brake: true,
    towing: false,
    bins: "820–1280 litres",
    image: swivelBrake,
    specs: [["Wheel diameter", "200 mm"], ["Tread width", "49 mm"], ["Load capacity", "205 kg per castor"], ...common, ["Brake", "Yes"]],
    description: [
      "A 200mm swivel castor with a foot brake for 820 to 1280 litre bins, including 1100 litre trade waste containers.",
      "Fit it alongside the matching non-brake castor so a full bin can be held still at the collection point.",
    ],
  },
  {
    id: "200mm-towing-castor-non-brake",
    code: "C200T2",
    name: "200mm Towing Castor, Non-Brake",
    summary: "200mm towing castor for bins that are moved in tow. Call for the full specification.",
    size: 200,
    brake: false,
    towing: true,
    bins: "Large four-wheeled bins",
    image: towing,
    illustrative: true,
    specs: [["Wheel diameter", "200 mm"], ["Brake", "No"]],
    description: [
      "A 200mm towing castor for four-wheeled bins that are moved in tow rather than by hand.",
      "Call us with your bin make and size and we'll confirm the fitting before you order.",
    ],
  },
  {
    id: "200mm-towing-castor-braked",
    code: "C200T41",
    name: "200mm Towing Castor, Braked",
    summary: "Braked 200mm towing castor for bins that are moved in tow. Call for the full specification.",
    size: 200,
    brake: true,
    towing: true,
    bins: "Large four-wheeled bins",
    image: towingBrake,
    illustrative: true,
    specs: [["Wheel diameter", "200 mm"], ["Brake", "Yes"]],
    description: [
      "A braked 200mm towing castor for four-wheeled bins that are moved in tow.",
      "Call us with your bin make and size and we'll confirm the fitting before you order.",
    ],
  },
];

export const castorHref = (castor: Castor) => `/castors/${castor.id}/`;
