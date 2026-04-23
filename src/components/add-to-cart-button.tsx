"use client";

import { useCartStore, type CartItem } from "@/store/cart-store";

type Props = {
  product: Omit<CartItem, "quantity">;
};

export function AddToCartButton({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className="mt-3 w-full rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
    >
      Add to cart
    </button>
  );
}
