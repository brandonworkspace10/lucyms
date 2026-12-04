export interface Product {
  id: string;
  name: string;
  /** Price in US cents. This is the source of truth for Stripe — never trust client prices. */
  price: number;
  description: string;
  sizes: string[];
  image: { src: string; alt: string };
  featured?: boolean;
}

// TODO: Replace placeholder images in /public/placeholders with real product photos
// (square, at least 1200×1200) and update `src` + `alt` below.
// TODO: Replace placeholder descriptions with real fabric/fit details.
export const products: Product[] = [
  {
    id: "lm-tie-dye-hoodie",
    name: "LM Tie-Dye Quality Hoodie",
    price: 7500,
    description:
      "Heavyweight, hand-dyed hoodie in sunset swirls. Soft enough for cold green-room nights.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: {
      src: "/placeholders/merch-hoodie.svg",
      alt: "LM Tie-Dye Quality Hoodie in coral, gold and teal swirls (placeholder image)",
    },
    featured: true,
  },
  {
    id: "lm-tie-dye-hoodie-1",
    name: "LM Tie-Dye Quality Hoodie 1",
    price: 7500,
    description:
      "The second dye run — deeper ocean tones, same cozy heavyweight fleece.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: {
      src: "/placeholders/merch-hoodie-1.svg",
      alt: "LM Tie-Dye Quality Hoodie 1 in deep teal swirls (placeholder image)",
    },
    featured: true,
  },
  {
    id: "lm-sweatpants-grey",
    name: "LM Sweatpants Grey",
    price: 5000,
    description:
      "Relaxed-fit heather grey sweats with the LM mark. Built for long drives.",
    sizes: ["S", "M", "L", "XL"],
    image: {
      src: "/placeholders/merch-sweatpants.svg",
      alt: "LM Sweatpants in heather grey (placeholder image)",
    },
    featured: true,
  },
  {
    id: "lm-quality-sleeveless",
    name: "LM Quality Sleeveless",
    price: 4000,
    description: "Lightweight sleeveless tee for sunny stages and beach sets.",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: {
      src: "/placeholders/merch-sleeveless.svg",
      alt: "LM Quality Sleeveless tee in sand (placeholder image)",
    },
  },
  {
    id: "lm-sleeveless-1",
    name: "LM Sleeveless 1",
    price: 4000,
    description: "The alternate sleeveless colorway with a tie-dye LM print.",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: {
      src: "/placeholders/merch-sleeveless-1.svg",
      alt: "LM Sleeveless 1 tee with tie-dye LM print (placeholder image)",
    },
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
