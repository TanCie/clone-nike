"use client";

import { useSyncExternalStore } from "react";

import { useCartStore } from "@/store/cart-store";

const emptySubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function CartBadge() {
  const hydrated = useHydrated();
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-black shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-900/70 dark:text-white">
      <span>Cart</span>
      <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-black px-2 py-0.5 text-xs text-white dark:bg-white dark:text-black">
        {hydrated ? totalItems : 0}
      </span>
    </div>
  );
}
