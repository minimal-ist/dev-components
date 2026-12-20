import { products } from "./products";

export type NavLink = {
  label: string;
  to: string;
};

export const primaryNav: NavLink[] = [
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "Capabilities", to: "/capabilities" },
  { label: "Contact", to: "/contact" },
];

/** Product links for the mega-menu and the footer column. */
export const productNav: NavLink[] = products.map((product) => ({
  label: product.name,
  to: `/products/${product.slug}`,
}));
