"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCart } from "@/lib/cart";
import { formatHarga, formatHargaIDR, getHargaJual } from "@/lib/price";
import { bukaWhatsApp, generatePesanWA } from "@/lib/whatsapp";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalHarga, clearCart } = useCart();
  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [catatan, setCatatan] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!nama || !hp || !alamat) return setError("Nama, HP, dan alamat wajib diisi.");
    if (!/^\d{9,}$/.test(hp)) return setError("Nomor HP minimal 9 digit dan hanya angka.");
    if (items.length === 0) return setError("Keranjang kosong.");

    const pesan = generatePesanWA(items, { nama, hp, alamat, catatan }, totalHarga());
    const nomorWA = process.env.NEXT_PUBLIC_WA_NUMBER || "";
    bukaWhatsApp(nomorWA, pesan);
    clearCart();
    router.push("/");
  };

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />
      <Navbar />
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-2">
        <section className="hf-card rounded-3xl p-5">
          <h1 className="text-3xl font-black text-[#3d220f]">Checkout</h1>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <input className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2.5 outline-none ring-orange-200 focus:ring-2" placeholder="Nama lengkap" value={nama} onChange={(e) => setNama(e.target.value)} />
            <input className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2.5 outline-none ring-orange-200 focus:ring-2" placeholder="Nomor WhatsApp / HP" value={hp} onChange={(e) => setHp(e.target.value)} />
            <textarea className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2.5 outline-none ring-orange-200 focus:ring-2" rows={4} placeholder="Alamat pengiriman" value={alamat} onChange={(e) => setAlamat(e.target.value)} />
            <textarea className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2.5 outline-none ring-orange-200 focus:ring-2" rows={3} placeholder="Catatan tambahan (opsional)" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
            {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
            <button className="w-full rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-4 py-2.5 font-black text-white transition hover:brightness-110">
              💬 Pesan via WhatsApp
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
                  <p className="text-[11px] font-semibold text-[#9a6b50]">{formatHargaIDR(getHargaJual(item.product) * item.qty)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-orange-200 pt-3 text-2xl font-black text-[#C8410A]">
            Total: {formatHarga(totalHarga())}
          </p>
          <p className="text-xs font-semibold text-[#7a4c31]">{formatHargaIDR(totalHarga())}</p>
        </section>
      </main>
    </div>
  );
}
