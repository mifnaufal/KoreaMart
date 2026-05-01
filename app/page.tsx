"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CategoryFilter from "@/components/CategoryFilter";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import { fetchProducts } from "@/lib/api";
import { Product } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<string[]>(["Semua"]);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();

    void (async () => {
      try {
        setLoading(true);
        setError("");
        const productRes = await fetchProducts(
          selectedCategory,
          debouncedSearch,
          controller.signal,
        );
        setProducts(productRes.data);
        setCategories(productRes.categories);
      } catch (error) {
        if (axios.isCancel(error)) {
          return;
        }
        setError("Gagal mengambil produk. Coba lagi.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [selectedCategory, debouncedSearch, reloadKey]);

  const handleRetry = () => {
    setReloadKey((prev) => prev + 1);
  };

  const content = useMemo(() => {
    if (loading) {
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="hf-card aspect-square animate-pulse rounded-2xl" />
          ))}
        </div>
      );
    }
    if (error) {
      return (
        <div className="hf-card rounded-2xl p-6 text-center">
          <p className="text-[#7f2f0b]">{error}</p>
          <button
            onClick={handleRetry}
            className="mt-3 rounded-xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-4 py-2 font-bold text-white"
          >
            Retry
          </button>
        </div>
      );
    }
    if (products.length === 0) {
      return (
        <p className="hf-card rounded-2xl p-6 text-center text-[#7f2f0b]">
          Produk tidak ditemukan. Coba keyword lain ya.
        </p>
      );
    }
    return <ProductGrid products={products} />;
  }, [loading, error, products]);

  return (
    <div className="relative overflow-hidden">
      <div className="hf-bg-badge hf-bg-badge-left" />
      <div className="hf-bg-badge hf-bg-badge-right" />
      <Navbar />
      <main className="mx-auto w-full max-w-screen-2xl px-4 py-4 sm:px-6 lg:px-8">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="hf-card hf-dotgrid relative overflow-hidden p-5 sm:p-6">
            <h1 className="hf-display text-5xl leading-[0.85] text-[#ff5a00] sm:text-7xl">
              Hidayah
              <span className="block text-[#1f130e]">Food</span>
            </h1>
            <p className="mt-3 text-sm font-semibold text-[#5f3a24]">
              Belanja bahan masak Indonesia di Korea. Cepat, jelas, langsung checkout WhatsApp.
            </p>
          </div>
          <div className="hf-card overflow-hidden p-0">
            <div className="h-full bg-[#5b1f13] p-5 sm:p-6 text-[#fff8ed]">
              <h2 className="hf-display text-3xl leading-none">Eat well, cook well</h2>
              <p className="mt-2 text-sm font-semibold text-[#ffd6bd]">
                Produk halal, bumbu nusantara, mie, minuman, dan kebutuhan dapur pilihan.
              </p>
              <div className="mt-4 space-y-1.5">
                <p className="hf-strip px-3 py-1.5 text-base">Promo hari ini</p>
                <p className="hf-strip px-3 py-1.5 text-base">Best seller</p>
                <p className="hf-strip px-3 py-1.5 text-base">Diskon kategori</p>
              </div>
            </div>
          </div>
        </section>
        <div className="hf-strip mt-4 overflow-hidden py-1.5 text-center text-base">
          Halal • Indonesian groceries • Seoul delivery
        </div>
        <div className="mt-4 space-y-3">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="hf-display text-3xl text-[#1f130e]">Products</h2>
            <span className="rounded-md border-2 border-[#1f130e] bg-[#fff7e8] px-2 py-0.5 text-xs font-black uppercase">
              {products.length} items
            </span>
          </div>
          {content}
        </section>
      </main>
    </div>
  );
}
