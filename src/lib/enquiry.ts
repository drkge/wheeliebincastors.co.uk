import { BUSINESS } from "@/consts";
import type { Castor } from "@/data/castors";

/** A mailto link with the castor and part code filled in, ready for a quantity. */
export function enquiryMailto(castor?: Castor) {
  const subject = castor ? `Price request: ${castor.name} (${castor.code})` : "Castor price request";
  const body = [
    "Hello,",
    "",
    "Could you send me a price for:",
    "",
    castor ? `Castor: ${castor.name}` : "Castor:",
    castor ? `Part code: ${castor.code}` : "Part code:",
    "Quantity: ",
    "Delivery postcode: ",
    "",
    "Thanks,",
  ].join("\n");
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
