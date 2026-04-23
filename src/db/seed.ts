import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });

import { db } from "./index";
import { products, type NewProduct } from "./schema";

const nikeProducts: NewProduct[] = [
  {
    slug: "air-max-90",
    name: "Nike Air Max 90",
    description:
      "Nothing as fly, nothing as comfortable, nothing as proven. The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents.",
    price: "130.00",
    category: "Lifestyle",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    inStock: true,
  },
  {
    slug: "air-force-1-07",
    name: "Nike Air Force 1 '07",
    description:
      "The radiance lives on in the Nike Air Force 1 '07, the b-ball OG that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.",
    price: "115.00",
    category: "Lifestyle",
    imageUrl:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    inStock: true,
  },
  {
    slug: "dunk-low-retro",
    name: "Nike Dunk Low Retro",
    description:
      "Created for the hardwood but taken to the streets, the '80s b-ball icon returns with classic details and throwback hoops flair.",
    price: "115.00",
    category: "Lifestyle",
    imageUrl:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80",
    inStock: true,
  },
  {
    slug: "pegasus-41",
    name: "Nike Pegasus 41",
    description:
      "A springy ride for any run, the Peg's familiar, just-for-you feel returns to help you accomplish your goals. This version has the same responsiveness and neutral support you love.",
    price: "140.00",
    category: "Running",
    imageUrl:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
    inStock: true,
  },
  {
    slug: "zoom-vomero-5",
    name: "Nike Zoom Vomero 5",
    description:
      "Plush to the max, the Vomero 5 is packed with premium cushioning to take you wherever you need to go. A lightly textured upper pairs with an oversized midsole for a cruiser aesthetic.",
    price: "175.00",
    category: "Running",
    imageUrl:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
    inStock: true,
  },
  {
    slug: "blazer-mid-77",
    name: "Nike Blazer Mid '77",
    description:
      "Styled for the '70s. Loved in the '80s. Classic in the '90s. Ready for the future. The Nike Blazer Mid '77 delivers a timeless design that's easy to wear.",
    price: "105.00",
    category: "Lifestyle",
    imageUrl:
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80",
    inStock: true,
  },
  {
    slug: "air-jordan-1-mid",
    name: "Air Jordan 1 Mid",
    description:
      "Inspired by the original AJ1, this mid-top edition maintains the clean lines and classic colors you love, while slight tweaks to the collar, tongue and stitching brings a fresh look.",
    price: "125.00",
    category: "Jordan",
    imageUrl:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80",
    inStock: true,
  },
  {
    slug: "invincible-3",
    name: "Nike Invincible 3",
    description:
      "Maximum cushioning supports every step, giving you the confidence to run as far as your heart (and legs) desire. We've updated the upper with more stretch to make it easier to get on and off.",
    price: "180.00",
    category: "Running",
    imageUrl:
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80",
    inStock: false,
  },
];

async function seed() {
  console.log("Seeding products...");

  await db.delete(products);
  const inserted = await db.insert(products).values(nikeProducts).returning();

  console.log(`Inserted ${inserted.length} products.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
