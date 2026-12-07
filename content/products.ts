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

export const products: Product[] = [
  {
    id: "lm-tie-dye-hoodie-1",
    name: "LM Tie-Dye Quality Hoodie 1",
    price: 7500,
    description: "Olive & rust tie-dye with an orange LM logo on the left chest.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: {
      src: "/photos/merch/lm-tie-dye-hoodie-1.jpg",
      alt: "LM Tie-Dye Quality Hoodie 1 in olive and rust with orange LM logo",
    },
    featured: true,
  },
  {
    id: "lm-tie-dye-hoodie",
    name: "LM Tie-Dye Quality Hoodie",
    price: 7500,
    description:
      "Black & grey spiral tie-dye with a pink LM logo on the left chest.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: {
      src: "/photos/merch/lm-tie-dye-hoodie.jpg",
      alt: "LM Tie-Dye Quality Hoodie in black and grey spiral with pink LM logo",
    },
    featured: true,
  },
  {
    id: "lm-sweatpants-grey",
    name: "LM Sweatpants (Grey)",
    price: 5000,
    description: "Heather grey with a Lucy Morningstar leg print.",
    sizes: ["S", "M", "L", "XL"],
    image: {
      src: "/photos/merch/lm-sweatpants-grey.jpg",
      alt: "LM Sweatpants in heather grey with Lucy Morningstar leg print",
    },
    featured: true,
  },
  {
    id: "lm-quality-sleeveless",
    name: "LM Quality Sleeveless",
    price: 4000,
    description: "Seafoam with a white LM logo on the left chest.",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: {
      src: "/photos/merch/lm-quality-sleeveless.jpg",
      alt: "LM Quality Sleeveless in seafoam with white LM logo",
    },
  },
  {
    id: "lm-sleeveless-1",
    name: "LM Sleeveless 1",
    price: 4000,
    description: "Washed blue with a white LM logo on the left chest.",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: {
      src: "/photos/merch/lm-sleeveless-1.jpg",
      alt: "LM Sleeveless 1 in washed blue with white LM logo",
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
