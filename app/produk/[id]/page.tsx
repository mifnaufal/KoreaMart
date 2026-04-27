"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import Navbar from "@/components/Navbar";
import { fetchProductById } from "@/lib/api";
import { useCart } from "@/lib/cart";
import {
  adaDiskon,
  formatHarga,
  formatHargaIDR,
  getHargaCoret,
  getHargaJual,
  hitungDiskonPersen,
  isHabis,
} from "@/lib/price";
import { Product } from "@/types/product";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await fetchProductById(params.id);
        setProduct(data);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) load();
  }, [params.id]);

  if (loading) return <div className="p-8 text-center text-[#7f2f0b]">Loading...</div>;
  if (!product) return <div className="p-8 text-center text-[#7f2f0b]">Produk tidak ditemukan.</div>;

  const habis = isHabis(product);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <p className="mb-4 text-sm text-[#9b6f55]">
          <Link href="/" className="hover:text-[#C8410A]">Beranda</Link> &gt; {product.category_name} &gt; {product.name}
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <ImageGallery product={product} />
          <div className="hf-card rounded-3xl p-5 md:p-6">
            <h1 className="text-2xl font-black text-[#381d0f]">{product.name}</h1>
            <p className="mt-2 inline-block rounded-full bg-[#FFF0E2] px-3 py-1 text-sm font-semibold text-[#9a3309]">
              {product.category_name}
            </p>
            <p className="mt-2 text-sm text-[#6b422a]">Berat: {product.weight}</p>
            <div className="mt-4">
              {getHargaCoret(product) && (
                <p className="text-sm text-[#af8a74] line-through">
                  {formatHarga(getHargaCoret(product) as number)}
                </p>
              )}
              <p className="text-3xl font-black text-[#C8410A]">{formatHarga(getHargaJual(product))}</p>
              <p className="text-xs font-semibold text-[#7a4c31]">{formatHargaIDR(getHargaJual(product))}</p>
              {adaDiskon(product) && (
                <p className="mt-1 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-700">
                  Hemat {hitungDiskonPersen(product)}%
                </p>
              )}
            </div>
            <p className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-bold ${habis ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
              {habis ? "Habis" : `Tersedia (${product.stock})`}
            </p>
            <div className="prose mt-6 max-w-none rounded-2xl border border-orange-100 bg-white p-4">
              <ReactMarkdown>{product.description || "-"}</ReactMarkdown>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => addItem(product)}
                disabled={habis}
                className="rounded-xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-4 py-2 font-bold text-white transition hover:brightness-110 disabled:from-gray-300 disabled:to-gray-300"
              >
                {habis ? "Stok Habis" : "Tambah ke Keranjang"}
              </button>
              <Link href="/" className="rounded-xl border border-orange-200 bg-white px-4 py-2 font-semibold text-[#7f2f0b]">
                Kembali ke Toko
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
