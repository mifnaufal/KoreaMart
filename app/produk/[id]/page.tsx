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

  if (loading) return <div className="p-8 text-center text-[#7f2f0b]">Memuat detail produk...</div>;
  if (!product) return <div className="p-8 text-center text-[#7f2f0b]">Produk tidak ditemukan. Silakan kembali ke katalog.</div>;

  const habis = isHabis(product);
  const detailRows = [
    { label: "ID Produk", value: product.id },
    { label: "SKU", value: product.sku || "-" },
    { label: "Category ID", value: product.category_id },
    { label: "Category", value: product.category_name },
    { label: "Berat", value: `${product.berat_gram} gram` },
    { label: "Dibuat", value: product.created_at },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <Navbar />
      <main className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-[#9b6f55]">
          <Link href="/" className="font-semibold hover:text-[#C8410A]">Beranda</Link> &gt; {product.category_name} &gt; {product.name}
        </p>
        <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <ImageGallery product={product} />
            <div className="rounded-3xl border border-orange-100 bg-[#fff7e8] p-6 shadow-[4px_4px_0_rgba(31,19,14,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6f55]">Detail Produk</p>
                  <h2 className="mt-2 text-lg font-black text-[#381d0f]">Informasi singkat</h2>
                </div>
                <p className="rounded-full bg-[#FFF0E2] px-3 py-1 text-xs font-semibold text-[#9a3309]">
                  {product.category_name}
                </p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9b6f55]">Stok</p>
                  <p className="mt-2 text-base font-black text-[#381d0f]">{habis ? "Habis" : product.stock}</p>
                </div>
                <div className="rounded-3xl bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9b6f55]">Harga API</p>
                  <p className="mt-2 text-base font-black text-[#C8410A]">{formatHarga(getHargaJual(product))}</p>
                  <p className="mt-1 text-xs font-semibold text-[#9b6f55]">{formatHargaIDR(getHargaJual(product))}</p>
                </div>
                {adaDiskon(product) && (
                  <div className="rounded-3xl bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#9b6f55]">Diskon</p>
                    <p className="mt-2 text-base font-black text-[#1f5f1f]">{hitungDiskonPersen(product)}%</p>
                  </div>
                )}
                <div className="rounded-3xl bg-white p-4 sm:col-span-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9b6f55]">Field API</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {detailRows.map((row) => (
                      <div key={row.label} className="rounded-2xl border border-orange-100 bg-[#fffaf4] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9b6f55]">{row.label}</p>
                        <p className="mt-1 break-words text-sm font-black text-[#381d0f]">{row.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hf-card rounded-[28px] p-6 xl:p-8">
            <h1 className="text-3xl font-black text-[#381d0f]">{product.name}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6b422a]">{product.description || "Tidak ada deskripsi produk."}</p>
            <div className="mt-6 rounded-[28px] border border-[#F3D4BD] bg-[#fff4e7] p-5">
              {getHargaCoret(product) && (
                <p className="text-sm text-[#af8a74] line-through">
                  {formatHarga(getHargaCoret(product) as number)}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-end gap-3">
                <p className="text-4xl font-black text-[#C8410A]">{formatHarga(getHargaJual(product))}</p>
                <p className="pb-1 text-sm font-semibold text-[#9b6f55]">{formatHargaIDR(getHargaJual(product))}</p>
              </div>
              {adaDiskon(product) && (
                <p className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1.5 text-sm font-bold text-green-700">
                  Hemat {hitungDiskonPersen(product)}%
                </p>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-bold ${habis ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                {habis ? "Stok Habis" : `Tersedia (${product.stock})`}
              </span>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-[#381d0f]">Deskripsi Produk</h2>
                <p className="mt-2 text-sm text-[#6b422a]">Konten di bawah ini diambil dari field `description` pada API produk.</p>
              </div>
              <div className="prose max-w-none rounded-3xl border border-orange-100 bg-white p-6">
                <ReactMarkdown>{product.description || ""}</ReactMarkdown>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => addItem(product)}
                disabled={habis}
                className="rounded-xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-5 py-3 text-base font-bold text-white transition hover:brightness-110 disabled:from-gray-300 disabled:to-gray-300"
              >
                {habis ? "Stok Habis" : "Tambah ke Keranjang"}
              </button>
              <Link href="/" className="rounded-xl border border-orange-200 bg-white px-5 py-3 text-base font-semibold text-[#7f2f0b]">
                Kembali ke Toko
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
