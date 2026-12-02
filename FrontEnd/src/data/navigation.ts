export interface NavItem {
  title: string;
  url: string;
}

export interface FooterLink {
  name: string;
  link?: string;
}

export const navItems: NavItem[] = [
  { title: "Home", url: "/" },
  { title: "Best Selling", url: "/best-selling" },
  { title: "Products", url: "/products" },
  { title: "Events", url: "/events" },
  { title: "FAQ", url: "/faq" },
];

export const footerProductLinks: FooterLink[] = [
  { name: "About us", link: "/about" },
  { name: "Careers", link: "/careers" },
  { name: "Store Locations" },
  { name: "Our Blog" },
  { name: "Reviews" },
];

export const footerCompanyLinks: FooterLink[] = [
  { name: "Game & Video", link: "/products?category=Music%20and%20Gaming" },
  { name: "Phone & Tablets", link: "/products?category=Mobile%20and%20Tablets" },
  { name: "Computers & Laptop", link: "/products?category=Computers%20and%20Laptops" },
  { name: "Accessories", link: "/products?category=Accesories" },
  { name: "Events", link: "/events" },
];

export const footerSupportLinks: FooterLink[] = [
  { name: "FAQ", link: "/faq" },
  { name: "Reviews" },
  { name: "Contact Us" },
  { name: "Shipping" },
  { name: "Live chat" },
];
