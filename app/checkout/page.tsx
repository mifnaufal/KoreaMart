"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCart } from "@/lib/cart";
import { formatHarga, getHargaJual } from "@/lib/price";
import { bukaWhatsApp, generatePesanWA } from "@/lib/whatsapp";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalHarga, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!nama || !hp || !alamat) return setError("Nama, HP, dan alamat wajib diisi.");
    if (!/^\d{9,}$/.test(hp)) return setError("Nomor HP minimal 9 digit dan hanya angka.");
    if (items.length === 0) return setError("Keranjang kosong.");

    const pesan = generatePesanWA(items, { nama, hp, alamat }, totalHarga());
    const nomorWA = process.env.NEXT_PUBLIC_WA_NUMBER || "";
    bukaWhatsApp(nomorWA, pesan);
    clearCart();
    router.push("/");
  };

  if (!mounted) {
    return (
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />
        <Navbar />
        <main className="mx-auto max-w-5xl gap-6 px-4 py-6">
          <div className="hf-card rounded-3xl p-5 text-center text-[#6b422a]">Memuat checkout...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />
      <Navbar />
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-2">
        <section className="hf-card rounded-3xl p-5">
          <div className="mb-4 rounded-3xl border border-orange-100 bg-[#fff9f0] p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9b6f55]">Informasi Pengiriman</p>
            <p className="mt-2 text-sm leading-6 text-[#6b422a]">
              Isi data lengkap untuk proses order. Pesanan akan dikonfirmasi lewat WhatsApp.
            </p>
          </div>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3d220f]">Nama lengkap</label>
              <input
                className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 outline-none transition focus:border-[#C8410A] focus:ring-2 focus:ring-orange-200"
                placeholder="Nama lengkap"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3d220f]">Nomor WhatsApp / HP</label>
              <input
                className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 outline-none transition focus:border-[#C8410A] focus:ring-2 focus:ring-orange-200"
                placeholder="08xxxxxxxxxx"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3d220f]">Alamat pengiriman</label>
              <textarea
                className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 outline-none transition focus:border-[#C8410A] focus:ring-2 focus:ring-orange-200"
                rows={5}
                placeholder="Alamat lengkap untuk pengiriman"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
              />
            </div>
            {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
            <button className="w-full rounded-2xl bg-gradient-to-r from-[#C8410A] to-[#F4632A] px-4 py-3 text-base font-black text-white transition hover:brightness-110">
              Pesan via WhatsApp
            </button>
          </form>
        </section>
        <section className="hf-card rounded-3xl p-5">
          <h2 className="text-2xl font-black text-[#3d220f]">Ringkasan Pesanan</h2>
          <div className="mt-3 space-y-2">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between gap-3 rounded-xl border border-orange-100 bg-white/70 px-3 py-2 text-sm">
                <span className="font-semibold text-[#4a2814]">{item.product.name} x{item.qty}</span>
                <div className="text-right">
                  <span className="font-bold text-[#7f2f0b]">{formatHarga(getHargaJual(item.product) * item.qty)}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-orange-200 pt-3 text-2xl font-black text-[#C8410A]">
            Total: {formatHarga(totalHarga())}
          </p>
        </section>
      </main>
    </div>
  );
}
