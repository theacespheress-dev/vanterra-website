/**
 * Services page copy and photos.
 *
 * DRAFT: describes what each service covers, in line with the summaries in
 * company.ts. Review before launch and remove anything VANTERRA does not
 * actually offer. Photo sources are listed in docs/IMAGE-CREDITS.md.
 */
import type { StaticImageData } from "next/image";
import { services } from "@/content/company";
import containerShip from "@/assets/images/container-ship-topdown.jpg";
import partsBins from "@/assets/images/parts-storage-bins.jpg";
import earthworks from "@/assets/images/construction-earthworks.jpg";
import warehouseAisle from "@/assets/images/warehouse-goods-aisle.jpg";
import inspection from "@/assets/images/materials-inspection.jpg";
import portAerial from "@/assets/images/port-aerial.jpg";

export const servicesHero = {
  eyebrow: "Our services",
  title: "Sourcing and procurement, managed from requirement to delivery.",
  intro:
    "Use one service on its own or let us run the whole purchase. Either way, you get one accountable team, verified suppliers and a clear record of every decision.",
};

type Detail = {
  lede: string;
  body: string;
  includes: string[];
  examples: string[];
  image: StaticImageData;
  alt: string;
};

const details: Record<string, Detail> = {
  "global-sourcing": {
    lede: "Find the right manufacturer or supplier, wherever they are.",
    body: "Local markets do not always have what you need at the right price, quality or lead time. We research international markets to find manufacturers and suppliers who can meet your specification, then present a shortlist with quotations you can compare on equal terms.",
    includes: [
      "Market research against your specification and budget",
      "Requests for quotation issued to suitable suppliers",
      "Side-by-side comparison of price, lead time and terms",
      "A recommended shortlist with the reasons behind it",
    ],
    examples: ["New product lines", "Alternative suppliers", "Hard-to-find items", "Cost reduction"],
    image: containerShip,
    alt: "Top-down aerial view of a container ship loaded with stacked cargo containers at sea",
  },
  "industrial-procurement": {
    lede: "Equipment, spare parts, tools and consumables, bought to specification.",
    body: "Industrial purchases depend on part numbers, standards and compatibility being exactly right. We work from your technical requirements, confirm them with the supplier before ordering, and manage the purchase through to dispatch.",
    includes: [
      "Technical specifications and part numbers confirmed before ordering",
      "Original-equipment and compatible alternatives compared",
      "Single orders, framework agreements and recurring supply",
      "Order follow-up from confirmation to dispatch",
    ],
    examples: ["Spare parts", "Pumps and motors", "Tools and instruments", "Consumables"],
    image: partsBins,
    alt: "Rows of labelled grey storage bins on tall warehouse shelving",
  },
  "heavy-machinery": {
    lede: "Construction, earthmoving, lifting and processing machinery.",
    body: "Machinery is a major investment, and the details matter: specification, condition, certification and delivery logistics. We source new and used equipment, review the documentation before you buy, and plan how it reaches your site.",
    includes: [
      "Specification and configuration matched to your application",
      "New and used machinery options",
      "Review of condition reports, certificates and documentation",
      "Planning for oversized and heavy-lift transport",
    ],
    examples: ["Excavators and loaders", "Cranes and lifting", "Crushing and screening", "Generators"],
    image: earthworks,
    alt: "Aerial view of a bulldozer moving gravel on an earthworks site",
  },
  "commercial-procurement": {
    lede: "General and commercial goods for businesses and projects.",
    body: "Not every purchase is technical, but each one still takes time to source, compare and chase. We handle facility supplies, fit-out materials and bulk or recurring orders, so your team can stay focused on its own work.",
    includes: [
      "Bulk, one-off and scheduled recurring orders",
      "Consolidation of several suppliers into one shipment",
      "Price benchmarking across suppliers",
      "Packing and labelling to your requirements",
    ],
    examples: ["Facility supplies", "Fit-out materials", "Safety equipment", "Bulk goods"],
    image: warehouseAisle,
    alt: "Two warehouse workers carrying cardboard boxes along an aisle of stocked pallet racking",
  },
  "supplier-verification": {
    lede: "Know who you are dealing with before you commit.",
    body: "Most sourcing problems start with a supplier who cannot deliver what they promised. We check prospective suppliers’ registration, capability and documents before any order is placed or payment is made, and report what we find in plain terms.",
    includes: [
      "Company registration and background checks",
      "Review of capability, capacity and certifications",
      "Factory visits and audits, arranged on request",
      "A written summary of findings and risks",
    ],
    examples: ["New suppliers", "Large first orders", "Supplier audits", "Due diligence"],
    image: inspection,
    alt: "Two warehouse staff in high-visibility clothing inspecting aluminium profiles on trestles",
  },
  "supply-coordination": {
    lede: "Keep production, inspection, shipping and paperwork on track.",
    body: "Once an order is placed, many parties need to work to the same schedule. We follow production, arrange inspections, coordinate with freight forwarders and keep the shipping documents together, with regular updates to you along the way.",
    includes: [
      "Production follow-up against agreed milestones",
      "Pre-shipment inspection, arranged on request",
      "Coordination with freight forwarders and customs brokers",
      "Shipping and compliance documents checked and shared",
    ],
    examples: ["Production tracking", "Inspections", "Freight coordination", "Documentation"],
    image: portAerial,
    alt: "Aerial view of a container terminal with ship-to-shore cranes and stacked cargo",
  },
};

/** The services from company.ts, each with its page detail and photo. */
export const serviceDetails = services.map((s) => {
  const d = details[s.slug];
  if (!d) throw new Error(`Missing services page detail for "${s.slug}"`);
  return { ...s, ...d };
});
