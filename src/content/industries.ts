/**
 * Industries page copy and photos.
 *
 * DRAFT: written from the sector summaries in company.ts. Review before
 * launch: keep only the sectors and items VANTERRA actually supplies, and do
 * not add client names or project references unless they are real and
 * approved for publication. Photo sources are listed in docs/IMAGE-CREDITS.md.
 */
import type { StaticImageData } from "next/image";
import { industries, services } from "@/content/company";
import highrise from "@/assets/images/construction-highrise-cranes.jpg";
import pipeHall from "@/assets/images/steel-pipe-hall.jpg";
import brassParts from "@/assets/images/machined-brass-parts.jpg";
import highway from "@/assets/images/highway-construction-aerial.jpg";
import windSolar from "@/assets/images/wind-solar-sunrise.jpg";
import valve from "@/assets/images/valve-maintenance.jpg";

export const industriesHero = {
  eyebrow: "Industries we serve",
  title: "Supply for the sectors that build, make and power economies.",
  intro:
    "Each sector has its own standards, lead times and site realities. We source with them in mind, so what arrives is right for the job, not just right on paper.",
};

type ServiceSlug = (typeof services)[number]["slug"];

type Detail = {
  lede: string;
  body: string;
  sourcing: string[];
  attention: string[];
  services: ServiceSlug[];
  image: StaticImageData;
  alt: string;
  /** CSS object-position, to keep the subject in frame in a wide crop */
  focus?: string;
};

const details: Record<string, Detail> = {
  construction: {
    lede: "Keeping sites supplied, on schedule and to specification.",
    body: "On a construction programme, a late delivery or a wrong grade of material holds up everything that follows. We source machinery, materials and site equipment against your drawings and specifications, and plan deliveries around your programme.",
    sourcing: [
      "Earthmoving and lifting machinery",
      "Structural steel and reinforcement",
      "Formwork and scaffolding",
      "Building and finishing materials",
      "Site equipment and temporary power",
    ],
    attention: [
      "Materials that meet the standards named in your specification",
      "Delivery windows that match the construction programme",
      "Mill certificates and test reports supplied with the goods",
    ],
    services: ["heavy-machinery", "global-sourcing", "supply-coordination"],
    image: highrise,
    alt: "Concrete frame of a high-rise building under construction, with tower cranes against a blue sky",
    focus: "50% 30%",
  },
  manufacturing: {
    lede: "Equipment, materials and parts that keep production running.",
    body: "Manufacturers need consistent raw materials, reliable components and fast access to spares when a line stops. We find suppliers who can hold quality from one batch to the next, and help you set up recurring supply.",
    sourcing: [
      "Production machinery and tooling",
      "Raw materials: metals, polymers and chemicals",
      "Components and sub-assemblies",
      "Spare parts and wear parts",
      "Packaging materials",
    ],
    attention: [
      "Consistent quality across repeat orders",
      "Material grades and certificates of conformity",
      "Lead times that support your production plan",
    ],
    services: ["industrial-procurement", "supplier-verification", "global-sourcing"],
    image: pipeHall,
    alt: "Worker guiding a bundle of steel pipes lifted by an overhead crane in a steel stockholding hall",
  },
  engineering: {
    lede: "Specialist items, supplied to your engineers’ drawings.",
    body: "Engineering work often calls for items that are not on any shelf: fabricated parts, precision components and specialist instruments. We work from your drawings and tolerances, and confirm them with the manufacturer before production starts.",
    sourcing: [
      "Precision machined components",
      "Fabricated and welded assemblies",
      "Test and measurement instruments",
      "Specialist tools",
      "Fasteners, seals and fittings",
    ],
    attention: [
      "Drawings, tolerances and materials agreed before production",
      "First-article and dimensional inspection, on request",
      "Traceability from material to finished part",
    ],
    services: ["industrial-procurement", "supplier-verification", "supply-coordination"],
    image: brassParts,
    alt: "Close-up of precision machined brass components",
  },
  infrastructure: {
    lede: "Equipment and materials for public works and large programmes.",
    body: "Roads, ports, utilities and public works involve large quantities, long programmes and strict documentation. We source in volume, phase deliveries to the programme, and keep the paperwork that contractors and authorities expect.",
    sourcing: [
      "Road construction and paving equipment",
      "Pipes, valves and utility materials",
      "Steel, cement and aggregates handling",
      "Electrical and lighting materials",
      "Safety and traffic management equipment",
    ],
    attention: [
      "Phased deliveries across a long programme",
      "Documentation for tenders, contractors and authorities",
      "Logistics for bulk, oversized and heavy cargo",
    ],
    services: ["heavy-machinery", "commercial-procurement", "supply-coordination"],
    image: highway,
    alt: "Aerial view of a highway with an elevated road under construction alongside it",
  },
  energy: {
    lede: "Supplies for power generation, oil and gas, and renewables.",
    body: "Energy projects and operations run to demanding technical and safety standards, often in remote locations. We source equipment and spares to the required ratings and certifications, and plan delivery to wherever the site is.",
    sourcing: [
      "Generators and power equipment",
      "Cables, switchgear and transformers",
      "Solar and wind components",
      "Pumps, valves and pipework",
      "Safety and protective equipment",
    ],
    attention: [
      "Equipment ratings and certifications for the application",
      "Delivery planning for remote and offshore sites",
      "Critical spares held ready for planned shutdowns",
    ],
    services: ["industrial-procurement", "heavy-machinery", "supply-coordination"],
    image: windSolar,
    alt: "Aerial view of wind turbines and a solar farm beneath a mountain range at sunrise",
    focus: "50% 65%",
  },
  "industrial-operations": {
    lede: "Maintenance, repair and operating supplies, on time.",
    body: "Unplanned downtime is expensive. We help plants and facilities keep the parts and consumables they rely on in supply, from urgent one-off spares to scheduled replenishment of everyday items.",
    sourcing: [
      "Mechanical and electrical spares",
      "Valves, bearings, seals and belts",
      "Lubricants and consumables",
      "Hand and power tools",
      "Workwear and protective equipment",
    ],
    attention: [
      "Fast turnaround for urgent spares",
      "Scheduled orders for routine consumables",
      "Original and compatible parts compared",
    ],
    services: ["industrial-procurement", "commercial-procurement", "supplier-verification"],
    image: valve,
    alt: "Technicians in work gloves operating the handwheel of a blue industrial gate valve",
    focus: "50% 40%",
  },
};

const serviceTitle = new Map(services.map((s) => [s.slug, s.title]));

/** The industries from company.ts, each with its page detail, photo and related services. */
export const industryDetails = industries.map((industry) => {
  const d = details[industry.slug];
  if (!d) throw new Error(`Missing industries page detail for "${industry.slug}"`);
  return {
    ...industry,
    ...d,
    relatedServices: d.services.map((slug) => ({ slug, title: serviceTitle.get(slug) ?? slug })),
  };
});
