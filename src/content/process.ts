/**
 * Our Process page copy.
 *
 * DRAFT: expands the five stages in company.ts. Review before launch: every
 * line describes how VANTERRA works, so remove anything you do not do. It
 * deliberately gives no turnaround times, fees or payment terms: add those
 * only once they are agreed policy.
 */
import { processSteps } from "@/content/company";

export const processHero = {
  eyebrow: "Our process",
  title: "A clear, five-stage process you can follow.",
  intro:
    "Every enquiry follows the same disciplined path, from first conversation to delivery on site. At each stage you know what we are doing, what you will receive and what we need from you.",
};

type StageDetail = {
  slug: string;
  body: string;
  weDo: string[];
  youReceive: string;
  weNeed: string;
};

const details: StageDetail[] = [
  {
    slug: "requirements",
    body: "Most sourcing problems start with a brief that was not clear enough. Before we approach the market, we make sure we understand exactly what you need, to what standard, by when and where.",
    weDo: [
      "Review your specifications, drawings or datasheets",
      "Clarify standards, certifications and approved alternatives",
      "Confirm quantities, delivery location and required date",
      "Agree the budget range and any commercial constraints",
    ],
    youReceive: "A written requirement brief for you to check and approve before any supplier is contacted.",
    weNeed: "Your specifications or a description of the item, quantities, delivery location and the date you need it by.",
  },
  {
    slug: "suppliers",
    body: "With an approved brief, we research the market for manufacturers and suppliers who can meet it, and invite them to quote on the same terms so their offers can be compared fairly.",
    weDo: [
      "Research manufacturers and suppliers against the brief",
      "Issue requests for quotation with your full requirements",
      "Answer supplier questions and clarify technical points",
      "Chase responses so the timeline holds",
    ],
    youReceive: "A summary of the suppliers approached and the quotations received.",
    weNeed: "Any suppliers or countries you prefer, or want us to avoid.",
  },
  {
    slug: "evaluation",
    body: "The cheapest quotation is not always the best one. We compare offers on equal terms and check the suppliers behind them before recommending one to you.",
    weDo: [
      "Compare price, lead time, delivery terms, payment terms and warranty",
      "Check company registration, capability and certifications",
      "Request samples, references or a factory audit where needed",
      "Highlight risks and how they can be managed",
    ],
    youReceive: "A side-by-side comparison with our recommendation, the reasons for it and a verification summary.",
    weNeed: "Your decision on which option to proceed with.",
  },
  {
    slug: "procurement",
    body: "Once you have chosen a supplier, we agree the final terms, place the order with your specification written into it, and follow production against the agreed milestones.",
    weDo: [
      "Negotiate final price, terms and delivery dates",
      "Confirm the specification in the purchase order",
      "Place the order and confirm it with the supplier",
      "Track production and resolve issues as they arise",
    ],
    youReceive: "Confirmed order details and regular progress updates until the goods are ready to ship.",
    weNeed: "Approval of the final terms, and payment according to the schedule agreed for your order.",
  },
  {
    slug: "delivery",
    body: "The last stage is where many orders go wrong. We coordinate inspection, freight and paperwork so the goods arrive as agreed, with the documents to prove it.",
    weDo: [
      "Arrange pre-shipment inspection, on request",
      "Coordinate freight forwarders and customs brokers",
      "Check shipping, origin and compliance documents",
      "Track the shipment through to delivery on site",
    ],
    youReceive: "Shipping updates, and a complete document pack once the goods have arrived.",
    weNeed: "A delivery contact, site receiving details and any import requirements in your country.",
  },
];

/** The five stages from company.ts, each with its page detail. */
export const processStages = processSteps.map((step, i) => {
  const d = details[i];
  if (!d) throw new Error(`Missing process page detail for stage ${i + 1}`);
  return { ...step, ...d };
});

export const enquiryChecklist = {
  eyebrow: "Before you enquire",
  title: "What to include in your enquiry.",
  intro: "The more we know at the start, the faster we can move. Do not worry if you do not have everything: we will help you fill the gaps.",
  items: [
    { title: "What you need", summary: "A description, specification, drawing or datasheet. For spare parts, the part number or a photo of the nameplate." },
    { title: "How many", summary: "Quantities, and whether this is a one-off or recurring order." },
    { title: "Standards", summary: "Any standards, certifications or approved brands the goods must meet." },
    { title: "Where and when", summary: "The delivery location and the date you need the goods on site." },
    { title: "Budget", summary: "A target price or budget range, if you have one." },
  ],
};

export const faqs = [
  {
    q: "Do I have to use every stage?",
    a: "No. Many clients use the full process, but you can also engage us for a single part of it, such as verifying a supplier you have already found or coordinating the shipment of an order you have placed.",
  },
  {
    q: "How long does sourcing take?",
    a: "It depends on the item, the market and the quantity. Once we have confirmed your requirement in stage one, we give you an estimated timeline for each stage and keep you updated against it.",
  },
  {
    q: "Who will I deal with?",
    a: "One named contact follows your order from enquiry to delivery, so you always know who to ask and never have to chase several parties.",
  },
  {
    q: "Do I have to accept your recommendation?",
    a: "No. We explain the options and the reasons behind our recommendation, and the decision is always yours.",
  },
  {
    q: "What if something goes wrong with an order?",
    a: "We raise problems with you as soon as we know about them, explain the options and work with the supplier to put them right. That is why we confirm specifications in writing and check documents at every stage.",
  },
];
