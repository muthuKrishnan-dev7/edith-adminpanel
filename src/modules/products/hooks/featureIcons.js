import {
  IconFlame,
  IconRosetteDiscount,
  IconGift,
  IconSparkles,
  IconTag,
} from "@tabler/icons-react";

// icon name saved in the DB -> real icon component
const ICONS = {
  IconFlame,
  IconRosetteDiscount,
  IconGift,
  IconSparkles,
  IconTag,
};

// unknown or missing name -> default tag icon
export const getFeatureIcon = (name) => ICONS[name] || IconTag;

// "HOT_SELLING" -> "Hot selling"
export const prettyLabel = (label = "") => {
  const text = String(label).replace(/_/g, " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};
