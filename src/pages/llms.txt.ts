import type { APIRoute } from "astro";
import { CASTORS, castorHref } from "@/data/castors";
import { BINS, binHref, castorLoad } from "@/data/bins";
import { BUSINESS, OUR_SITES, SITE_DESCRIPTION, SITE_URL } from "@/consts";

// A plain-text index of the site for AI assistants and answer engines (https://llmstxt.org).
export const GET: APIRoute = () => {
  const body = [
    `# ${BUSINESS.name}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Key facts",
    "",
    `- ${BUSINESS.name} supplies replacement castors for four-wheeled wheelie bins and trade waste containers across the UK, run by ${BUSINESS.legalName} from Lugton, Ayrshire.`,
    "- 160mm castors suit 400 to 820 litre bins (195 kg per castor); 200mm castors suit 820 to 1280 litre bins (205 kg per castor).",
    "- All swivel castors have a 135 x 110 mm top plate, a black rubber tyre on a pressed steel centre and a roller bearing.",
    "- Prices are given on request: call or email with the part code and quantity.",
    `- Phone: ${BUSINESS.telephoneDisplay}. Email: ${BUSINESS.email}.`,
    "",
    "## Castors",
    "",
    ...CASTORS.map((castor) => `- [${castor.name} (${castor.code})](${SITE_URL}${castorHref(castor)}): ${castor.summary}`),
    "",
    "## Castors by bin size",
    "",
    ...BINS.map(
      (bin) =>
        `- [${bin.litres} litre bin castors](${SITE_URL}${binHref(bin)}): ${bin.castor}mm swivel castors, ${castorLoad(bin.castor)} kg each; a full ${bin.litres} litre bin is typically rated to ${bin.maxLoad} kg.`,
    ),
    "",
    "## Help",
    "",
    `- [How to replace a wheelie bin castor](${SITE_URL}/how-to-replace-a-wheelie-bin-castor/): six steps, tools and safety.`,
    `- [Size guide: which castor fits my bin?](${SITE_URL}/#size-guide)`,
    `- [FAQs](${SITE_URL}/#faq)`,
    "",
    "## Related sites",
    "",
    ...OUR_SITES.map((site) => `- [${site.name}](${site.href}): ${site.blurb}.`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
