"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { BASE_IMG } from "@/lib/api";
import { useCart } from "@/lib/cart";
import { formatHarga, formatHargaIDR, getHargaJual } from "@/lib/price";

export default function CartPage() {
  const { items, updateQty, removeItem, totalItems, totalHarga } = useCart();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-14 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-3xl font-black text-[#3d220f]">Keranjang Belanja ({totalItems()})</h1>
        {items.length === 0 ? (
          <div className="hf-card mt-6 rounded-3xl p-8 text-center">
            <p className="text-[#7f2f0b]">Keranjang masih kosong.</p>
            <Link href="/" className="mt-3 inline-block rounded-xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-4 py-2 font-bold text-white">
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="hf-card grid grid-cols-[64px,1fr] gap-3 rounded-2xl p-3 md:grid-cols-[64px,1fr,auto] md:items-center">
                <div className="relative h-16 w-16 overflow-hidden rounded">
                  <Image src={`${BASE_IMG}${item.product.image_url}`} alt={item.product.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-extrabold text-[#402312]">{item.product.name}</p>
                  <p className="text-sm text-[#7a4c31]">{formatHarga(getHargaJual(item.product))}</p>
                  <p className="text-xs font-semibold text-[#9a6b50]">{formatHargaIDR(getHargaJual(item.product))}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button className="rounded-lg border border-orange-200 bg-white px-2" onClick={() => updateQty(item.product.id, item.qty - 1)}>-</button>
                    <span className="font-black text-[#7f2f0b]">{item.qty}</span>
                    <button className="rounded-lg border border-orange-200 bg-white px-2" onClick={() => updateQty(item.product.id, item.qty + 1)}>+</button>
                    <button className="ml-2 text-sm font-bold text-red-600" onClick={() => removeItem(item.product.id)}>Hapus</button>
                  </div>
                </div>
                <p className="text-lg font-black text-[#C8410A]">{formatHarga(getHargaJual(item.product) * item.qty)}</p>
              </div>
            ))}
            <div className="hf-card rounded-3xl p-5">
              <p className="text-[#7f2f0b]">Total item: {totalItems()}</p>
              <p className="text-2xl font-black text-[#3d220f]">Total: {formatHarga(totalHarga())}</p>
              <p className="text-xs font-semibold text-[#7a4c31]">{formatHargaIDR(totalHarga())}</p>
              <div className="mt-3 flex gap-3">
                <Link href="/checkout" className="rounded-xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-4 py-2 font-bold text-white">
                  Lanjut ke Checkout
                </Link>
                <Link href="/" className="rounded-xl border border-orange-200 bg-white px-4 py-2 font-semibold text-[#7f2f0b]">
                  Lanjutkan Belanja
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
