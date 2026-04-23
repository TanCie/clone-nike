import Image from "next/image";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { CartBadge } from "@/components/cart-badge";
import { db } from "@/db";
import { products } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allProducts = await db.select().from(products).orderBy(products.id);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-black/5 bg-white/80 px-6 py-4 backdrop-blur dark:border-white/10 dark:bg-black/80 sm:px-10">
        <h1 className="text-xl font-bold tracking-tight text-black dark:text-white">
          clone-nike
        </h1>
        <CartBadge />
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
        <section className="mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            Featured
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            {allProducts.length} products from the database, rendered with
            Drizzle.
          </p>
        </section>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allProducts.map((product) => (
            <li
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="flex flex-1 flex-col pt-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-black dark:text-white">
                    {product.name}
                  </h3>
                  <span className="shrink-0 text-base font-semibold text-black dark:text-white">
                    ${product.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {product.category}
                </p>
                <p className="mt-2 line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300">
                  {product.description}
                </p>

                {product.inStock ? (
                  <AddToCartButton
                    product={{
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      price: product.price,
                      imageUrl: product.imageUrl,
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-3 w-full cursor-not-allowed rounded-full border border-black/10 bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-500 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    Out of stock
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
