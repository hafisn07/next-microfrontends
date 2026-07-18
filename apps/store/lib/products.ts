export type Product = {
  slug: string;
  name: string;
  price: number;
  blurb: string;
};

export const products: Product[] = [
  {
    slug: "nebula-lamp",
    name: "Nebula Lamp",
    price: 89,
    blurb: "A desk lamp that paints your ceiling with stars.",
  },
  {
    slug: "aero-chair",
    name: "Aero Chair",
    price: 240,
    blurb: "An ergonomic mesh chair for long build sessions.",
  },
  {
    slug: "mono-keyboard",
    name: "Mono Keyboard",
    price: 130,
    blurb: "A tactile 65% board with a very satisfying thock.",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
