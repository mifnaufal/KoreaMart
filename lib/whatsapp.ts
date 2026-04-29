import { CartItem } from "@/lib/cart";
import { formatHarga, getHargaJual } from "@/lib/price";

export interface CheckoutData {
  nama: string;
  hp: string;
  alamat: string;
  catatan?: string;
}

export function generatePesanWA(
  items: CartItem[],
  data: CheckoutData,
  totalHarga: number
): string {
  const daftarProduk = items
    .map((item, index) => {
      const hargaPerPcs = getHargaJual(item.product);
      const subtotal = hargaPerPcs * item.qty;
      return `${index + 1}. ${item.product.name}\n   Qty: ${item.qty}\n   Harga: ${formatHarga(hargaPerPcs)}/pcs\n   Subtotal: ${formatHarga(subtotal)}`;
    })
    .join("\n\n");

  const ongkosKirim = 5000 * (Number(process.env.NEXT_PUBLIC_IDR_PER_KRW || 12)); // 5000 KRW in IDR
  const totalAkhir = totalHarga + ongkosKirim;

  return `Halo, saya ingin memesan produk berikut:\n\n${daftarProduk}\n\nSubtotal: ${formatHarga(totalHarga)}\nOngkir: ${formatHarga(ongkosKirim)}\nTotal: ${formatHarga(totalAkhir)}\n\nNama: ${data.nama}\nHP: ${data.hp}\nAlamat: ${data.alamat}${data.catatan ? `\nCatatan: ${data.catatan}` : ""}\n\nTerima kasih!`;
}

export function bukaWhatsApp(nomorWA: string, pesan: string): void {
  const encoded = encodeURIComponent(pesan);
  const nomor = nomorWA.replace(/[^0-9]/g, "");
  window.open(`https://wa.me/${nomor}?text=${encoded}`, "_blank");
}
