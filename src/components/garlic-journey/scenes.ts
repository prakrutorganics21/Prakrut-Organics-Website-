import farm from "@/assets/garlic-farm.webp";
import processing from "@/assets/garlic-processing.webp";
import transport from "@/assets/garlic-journey/transport.webp";
import cleaning from "@/assets/garlic-journey/cleaning.webp";
import packaging from "@/assets/garlic-journey/packaging.webp";
import mall from "@/assets/garlic-journey/mall.webp";
import farmMobile from "@/assets/garlic-journey/farm-mobile-lite.webp";
import transportMobile from "@/assets/garlic-journey/transport-mobile.webp";
import processingMobile from "@/assets/garlic-journey/processing-mobile.webp";

export const scenes = [
  {
    label: "Sourcing",
    title: "From Global Farms.",
    copy: "Carefully sourced red garlic for modern businesses.",
    image: farm,
    mobile: farmMobile,
  },
  {
    label: "Transportation",
    title: "Sourced Globally. Delivered with Care.",
    copy: "After import, garlic travels by road to the processing facility.",
    image: transport,
    mobile: transportMobile,
  },
  {
    label: "Cleaning",
    title: "Cleaned with Precision.",
    copy: "Whole bulbs are cleaned and checked before clove separation.",
    image: cleaning,
  },
  {
    label: "Separation",
    title: "Precision in Every Clove.",
    copy: "Whole garlic bulbs transformed into individual cloves through specialised processing.",
    image: processing,
    mobile: processingMobile,
  },
  {
    label: "Packaging",
    title: "Prepared for Modern Retail.",
    copy: "Skin-on cloves move into retail packaging. Formats are agreed with each buyer.",
    image: packaging,
  },
  {
    label: "Mall Distribution",
    title: "From Global Farms to Modern Retail.",
    copy: "Your reliable partner for red garlic processing and commercial supply.",
    image: mall,
  },
] as const;
