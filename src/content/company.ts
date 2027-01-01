import {
  Briefcase,
  Building2,
  Cog,
  DraftingCompass,
  FileCheck2,
  Forklift,
  Gauge,
  HardHat,
  Route,
  ShieldCheck,
  Waypoints,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Item = { slug: string; title: string; summary: string; icon: LucideIcon };

export const services: Item[] = [
  {
    slug: "global-sourcing",
    title: "Global Sourcing",
    summary:
      "We identify manufacturers and suppliers across international markets that match your specification, budget and timeline.",
    icon: Route,
  },
  {
    slug: "industrial-procurement",
    title: "Industrial Procurement",
    summary:
      "Purchasing of industrial equipment, spare parts, tools and consumables, managed against your technical and commercial requirements.",
    icon: FileCheck2,
  },
  {
    slug: "heavy-machinery",
    title: "Heavy Machinery and Equipment",
    summary:
      "Sourcing of construction, earthmoving, lifting and processing machinery, with specifications and documentation reviewed before purchase.",
    icon: Forklift,
  },
  {
    slug: "commercial-procurement",
    title: "Commercial Procurement",
    summary:
      "General and commercial goods for businesses and projects, from facility supplies to bulk and recurring orders.",
    icon: Briefcase,
  },
  {
    slug: "supplier-verification",
    title: "Supplier Identification and Verification",
    summary:
      "Background, capability and document checks on prospective suppliers before you commit to an order.",
    icon: ShieldCheck,
  },
  {
    slug: "supply-coordination",
    title: "Supply Coordination",
    summary:
      "Coordination of production schedules, inspections, shipping and paperwork so goods arrive as agreed.",
    icon: Waypoints,
  },
];

export const industries: Item[] = [
  {
    slug: "construction",
    title: "Construction",
    summary: "Machinery, building materials, steel, formwork and site equipment for contractors and developers.",
    icon: HardHat,
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    summary: "Production equipment, raw materials, components and spare parts for factories and processors.",
    icon: Cog,
  },
  {
    slug: "engineering",
    title: "Engineering",
    summary: "Specialist tools, instruments and fabricated components, supplied to your engineers' specification.",
    icon: DraftingCompass,
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    summary: "Equipment and materials for roads, ports, utilities and public works programmes.",
    icon: Building2,
  },
  {
    slug: "energy",
    title: "Energy",
    summary: "Supplies for power generation, oil and gas, and renewable energy projects and operations.",
    icon: Zap,
  },
  {
    slug: "industrial-operations",
    title: "Industrial Operations",
    summary: "Maintenance, repair and operating supplies that keep plants and facilities running.",
    icon: Gauge,
  },
];

export const processSteps = [
  {
    title: "Understand your requirements",
    summary:
      "We confirm specifications, quantities, standards, budget, destination and timeline before approaching the market.",
  },
  {
    title: "Identify suitable suppliers",
    summary: "We research the market to find manufacturers and suppliers able to meet the brief.",
  },
  {
    title: "Evaluate and verify suppliers",
    summary:
      "We compare quotations and check each shortlisted supplier's capability, documentation and record.",
  },
  {
    title: "Manage procurement",
    summary: "We negotiate terms, place orders and follow production, keeping you informed at each milestone.",
  },
  {
    title: "Coordinate supply and delivery",
    summary: "We coordinate inspection, shipping and documentation through to delivery at your site.",
  },
];

export const reasons = [
  {
    title: "Global supplier access",
    summary: "Reach manufacturers and suppliers beyond your local market, so you can compare more options.",
  },
  {
    title: "Professional procurement",
    summary: "Structured requests for quotation, clear comparisons and documented purchasing decisions.",
  },
  {
    title: "Reliable sourcing",
    summary: "Suppliers are checked before orders are placed, reducing the risk of delays and disputes.",
  },
  {
    title: "Industry-focused solutions",
    summary: "Sourcing shaped by the technical demands of construction, manufacturing and industrial work.",
  },
  {
    title: "Transparent communication",
    summary: "Regular updates on quotations, orders and shipments, through a single point of contact.",
  },
  {
    title: "Client-focused service",
    summary: "Your specification, budget and timeline set the brief, and we work to them.",
  },
];

export const sectorsLine = [
  "Heavy machinery",
  "Industrial equipment",
  "Construction materials",
  "Manufacturing supplies",
  "Commercial procurement",
];
