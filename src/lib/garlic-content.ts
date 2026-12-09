import inquiryPhoto from "@/assets/garlic-inquiry.webp";
import bulkInquiryPhoto from "@/assets/garlic-bulk-inquiry.png";
import bulbPhoto from "@/assets/garlic-hero.webp";
import farmPhoto from "@/assets/garlic-farm.webp";
import processingPhoto from "@/assets/garlic-processing.webp";
import packagingPhoto from "@/assets/garlic-packaging.webp";
import qualityPhoto from "@/assets/garlic-quality.webp";
import retailPhoto from "@/assets/garlic-retail.webp";
import wholesalePhoto from "@/assets/garlic-wholesale.webp";
import clovesPhoto from "@/assets/garlic-cloves.webp";

import { business } from "./business";

export const brandName = business.name;
export const sitePhotos = {
  inquiryPhoto,
  bulkInquiryPhoto,
  bulbPhoto,
  farmPhoto,
  processingPhoto,
  packagingPhoto,
  qualityPhoto,
  retailPhoto,
  wholesalePhoto,
  clovesPhoto,
};

const primaryNavItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Products", to: "/products" },
] as const;

const processNavItems = [
  { label: "Sourcing & Imports", to: "/sourcing" },
  { label: "Processing & Technology", to: "/processing" },
  { label: "Quality Assurance", to: "/quality" },
] as const;

const secondaryNavItems = [
  { label: "Industries We Serve", to: "/industries" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact Us", to: "/contact" },
] as const;

export const navItems = [...primaryNavItems, ...processNavItems, ...secondaryNavItems] as const;
export const headerNavItems = [
  ...primaryNavItems,
  { label: "Our Process", items: processNavItems },
  ...secondaryNavItems,
] as const;

export const productCatalog = [
  {
    slug: "red-garlic-bulbs",
    title: "Premium Red Garlic Bulbs",
    short: "Whole bulbs selected for commercial supply.",
    description:
      "Red garlic bulbs sourced for buyers seeking dependable produce supply. Selection and availability are confirmed against each order.",
    image: bulbPhoto,
    alt: "Whole red-purple garlic bulbs on a dark surface",
    format: "Whole bulbs",
    packaging: "Format and pack size confirmed for each requirement.",
  },
  {
    slug: "separated-cloves",
    title: "Machine-Separated Cloves",
    short: "Whole cloves separated from the bulb, skin intact.",
    description:
      "Individual cloves prepared from whole bulbs using specialised separation machinery. Cloves retain their natural skins throughout separation.",
    image: clovesPhoto,
    alt: "Naturally skin-on red garlic cloves",
    format: "Whole, skin-on cloves",
    packaging: "Format and pack size confirmed for each requirement.",
  },
  {
    slug: "retail-packs",
    title: "Retail Packaging",
    short: "Pack formats discussed for retail requirements.",
    description:
      "Retail-ready presentation can be discussed around your product and shelf requirements. Final format and availability are confirmed directly with the team.",
    image: packagingPhoto,
    alt: "Garlic with blank retail packaging concepts",
    format: "Retail format by discussion",
    packaging: "Sizes and availability are not yet confirmed.",
  },
  {
    slug: "bulk-supply",
    title: "Bulk Commercial Packaging",
    short: "Bulk supply options for trade buyers.",
    description:
      "A commercial supply format for wholesalers, distributors and larger buyers. Quantity, packaging and dispatch details are confirmed by inquiry.",
    image: wholesalePhoto,
    alt: "Garlic crates and cartons in a distribution warehouse",
    format: "Bulk format by discussion",
    packaging: "Sizes and availability are not yet confirmed.",
  },
];

export const editorialPages = {
  about: {
    label: "About us",
    title: "From global farms to your business.",
    intro: "Red garlic supply for retailers, wholesalers and distribution partners.",
    image: farmPhoto,
    alt: "Rows of garlic plants and freshly harvested bulbs",
    sectionTitle: "A focused garlic supply business",
    sections: [
      [
        "Our work",
        "We import red garlic bulbs, process them into whole individual cloves, and prepare products for commercial buyers.",
      ],
      [
        "Our approach",
        "Product selection, processing and packaging are shaped around buyer requirements. Specific availability and formats are confirmed for each inquiry.",
      ],
      [
        "Our vision",
        "Make commercial garlic procurement simpler for retailers, wholesalers and distributors.",
      ],
      [
        "Our values",
        "Careful product handling, clear order specifications and responsive communication guide our work.",
      ],
    ],
  },
  sourcing: {
    label: "Sourcing & imports",
    title: "A considered path from source to supply.",
    intro:
      "Care begins with selecting garlic for the needs of the order, then coordinating procurement and import before processing begins.",
    image: bulbPhoto,
    alt: "Carefully selected purple garlic bulbs",
    sectionTitle: "A clear sourcing conversation",
    sections: [
      [
        "Understand the requirement",
        "We start with the product type, quantity and packaging needs of the business buyer.",
      ],
      [
        "Select and procure",
        "Red garlic is sourced through international suppliers. Supplier origin and order availability are confirmed directly for each requirement.",
      ],
      [
        "Coordinate import",
        "Procurement and import coordination link the agreed supply to the next processing steps.",
      ],
    ],
  },
  processing: {
    label: "Processing & technology",
    title: "Where technology meets agricultural quality.",
    intro:
      "Specialised machinery separates whole garlic bulbs into individual cloves, followed by sorting, inspection and packaging.",
    image: processingPhoto,
    alt: "Stainless machinery separating garlic bulbs into cloves",
    sectionTitle: "What happens at each stage",
    sections: [
      ["Source", "Red garlic bulbs are selected and procured for the order."],
      ["Import", "Supply is coordinated before the processing stage."],
      [
        "Separate",
        "Specialised machinery separates each bulb into whole cloves. The cloves retain their natural skins.",
      ],
      [
        "Sort and inspect",
        "Cloves are sorted and checked as part of the quality-focused workflow.",
      ],
      [
        "Pack",
        "Packaging requirements are discussed with each buyer; sizes remain subject to confirmation.",
      ],
      ["Distribute", "Prepared garlic is supplied to business buyers and distribution partners."],
    ],
  },
  quality: {
    label: "Quality assurance",
    title: "Care at every stage of handling.",
    intro: "How we check product condition before dispatch.",
    image: qualityPhoto,
    alt: "Garlic cloves being inspected on a clean processing line",
    sectionTitle: "How we check and handle garlic",
    sections: [
      ["Sourcing", "Product selection is aligned to the order and confirmed with the buyer."],
      [
        "Processing hygiene",
        "Processing and handling are considered throughout the separation and sorting workflow.",
      ],
      ["Inspection and sorting", "Cloves are reviewed as part of preparation before packaging."],
      [
        "Packaging checks",
        "Review product condition and packing requirements before a shipment is prepared.",
      ],
      [
        "Storage and dispatch",
        "Handling and dispatch details are discussed for the specific supply requirement.",
      ],
    ],
  },
  industries: {
    label: "Industries we serve",
    title: "Supply shaped around the way you sell.",
    intro:
      "We work with businesses looking for red garlic bulbs, separated cloves or a commercial packaging conversation.",
    image: retailPhoto,
    alt: "Garlic displayed for shoppers at a grocery market",
    sectionTitle: "For commercial buyers",
    sections: [
      ["Malls & supermarkets", "Discuss products and presentation for larger retail environments."],
      [
        "Grocery stores & retail shops",
        "Talk through supply and formats for independent and multi-location stores.",
      ],
      [
        "Wholesalers & distributors",
        "Share volume and destination details to start a bulk supply conversation.",
      ],
    ],
  },
} as const;

export const blogPosts = [
  {
    slug: "red-garlic-characteristics",
    title: "Understanding red garlic and its natural characteristics",
    summary:
      "A closer look at the whole bulb, its papery skin and how a buyer can describe a product requirement.",
    image: clovesPhoto,
    alt: "Close detail of naturally skin-on red garlic cloves",
    body: [
      "Red garlic is recognised by the colour of its outer skin, but the needs of a commercial buyer go beyond appearance. Product type, condition and intended use all help define a useful supply conversation.",
      "When discussing an order, describe whether you need whole bulbs or separated cloves, along with an expected quantity and destination. Specific availability should always be confirmed with the supplier.",
    ],
  },
  {
    slug: "bulb-to-clove-processing",
    title: "How garlic bulbs are processed into individual cloves",
    summary: "A simple overview of separation, sorting and inspection in a commercial workflow.",
    image: processingPhoto,
    alt: "Garlic bulbs and cloves at a separation machine",
    body: [
      "A whole bulb contains individual cloves held together beneath the outer skin. Specialised machinery can separate the bulb into whole cloves for further sorting.",
      "Separation is not the same as peeling. The cloves can remain in their natural skins as they move through inspection and packaging steps.",
    ],
  },
  {
    slug: "sourcing-for-retail",
    title: "Why thoughtful garlic sourcing matters to retail businesses",
    summary: "A practical starting point for matching sourcing conversations to a store's needs.",
    image: farmPhoto,
    alt: "Garlic growing rows at harvest time",
    body: [
      "A useful sourcing conversation starts with the buyer's requirement: product type, expected volume, destination and packaging preferences.",
      "Supplier origin, product availability and order details should be confirmed directly rather than assumed from a general description.",
    ],
  },
  {
    slug: "commercial-garlic-packaging",
    title: "Choosing garlic packaging for commercial distribution",
    summary:
      "What to discuss when packaging needs differ across retail, wholesale and distribution.",
    image: wholesalePhoto,
    alt: "Unbranded cartons and garlic crates in a warehouse",
    body: [
      "Packaging requirements vary by buyer and route to market. Retail presentation, wholesale handling and distribution all raise different practical questions.",
      "Discuss format, quantity, labelling and destination with the supplier. Specific pack sizes and availability should be confirmed before an order is agreed.",
    ],
  },
];

export const galleryItems = [
  {
    title: "Red garlic",
    category: "Produce",
    image: bulbPhoto,
    alt: "Red and purple garlic bulbs",
  },
  {
    title: "At harvest",
    category: "Sourcing",
    image: farmPhoto,
    alt: "Garlic growing rows and a harvest crate",
  },
  { title: "Whole cloves", category: "Produce", image: clovesPhoto, alt: "Skin-on garlic cloves" },
  {
    title: "Separation machinery",
    category: "Processing",
    image: processingPhoto,
    alt: "Stainless steel garlic processing machine",
  },
  {
    title: "Careful inspection",
    category: "Processing",
    image: qualityPhoto,
    alt: "Garlic quality inspection",
  },
  {
    title: "Packing concepts",
    category: "Packaging",
    image: packagingPhoto,
    alt: "Garlic with blank packaging",
  },
  {
    title: "On the shelf",
    category: "Distribution",
    image: retailPhoto,
    alt: "Garlic in a grocery produce department",
  },
  {
    title: "Commercial supply",
    category: "Distribution",
    image: wholesalePhoto,
    alt: "Garlic cartons and crates in a warehouse",
  },
] as const;

export function seoMetadata(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
export const industries = [
  { name: "Malls", image: retailPhoto, position: "28% center" },
  { name: "Supermarkets", image: retailPhoto, position: "75% center" },
  { name: "Grocery stores", image: packagingPhoto, position: "25% center" },
  { name: "Retail shops", image: packagingPhoto, position: "76% center" },
  { name: "Wholesalers", image: wholesalePhoto, position: "28% center" },
  { name: "Food distributors", image: wholesalePhoto, position: "75% center" },
] as const;

export const faqs = [
  {
    question: "Do the separated garlic cloves retain their skins?",
    answer:
      "Yes. The machine separates whole bulbs into individual cloves with their natural skins intact.",
  },
  {
    question: "Who can request bulk garlic supply?",
    answer:
      "Supermarkets, malls, grocery stores, retail shops, wholesalers and food distributors can send an inquiry.",
  },
  {
    question: "Which pack sizes and quantities are available?",
    answer:
      "Pack formats, sizes and availability are confirmed for each requirement. Include your preferred packaging and expected quantity in kilograms.",
  },
  {
    question: "How can I discuss the origin of a batch?",
    answer:
      "Include your sourcing requirements in your inquiry so the supplier origin can be confirmed for the order.",
  },
] as const;

export const qualityDocuments: ReadonlyArray<{ title: string; href: string }> = [];
