export interface BrandingItem {
  id: number;
  title: string;
  description: string;
  iconName: "truck" | "gift" | "tag" | "shield";
}

export const brandingData: BrandingItem[] = [
  {
    id: 1,
    title: "Free Shipping",
    description: "From all orders over $100",
    iconName: "truck",
  },
  {
    id: 2,
    title: "Daily Surprise Offers",
    description: "Save up to 25% off",
    iconName: "gift",
  },
  {
    id: 3,
    title: "Affordable Prices",
    description: "Get Factory direct price",
    iconName: "tag",
  },
  {
    id: 4,
    title: "Secure Payments",
    description: "100% protected payments",
    iconName: "shield",
  },
];
