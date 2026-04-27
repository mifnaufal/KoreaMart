"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useCart } from "@/lib/cart";

export default function CartIcon() {
  const totalItems = useCart((state) => state.totalItems());
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <Link
      href="/keranjang"
      className="relative rounded-xl border-2 border-[#1f130e] bg-[#fff7e8] px-4 py-2 font-extrabold text-[#1f130e] transition hover:-translate-y-0.5"
    >
      <span>🛒 Keranjang</span>
      {mounted && totalItems > 0 && (
        <span className="hf-animate-pop absolute -right-2 -top-2 rounded-full bg-[#ff5a00] px-2 text-xs text-white hf-badge">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
