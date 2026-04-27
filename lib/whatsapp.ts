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
    .map((item) => {
      const subtotal = getHargaJual(item.product) * item.qty;
      return `• ${item.product.name} x${item.qty} = ${formatHarga(subtotal)}`;
    })
    .join("\n");

  return `Halo HidayahFood, saya ingin memesan:\n\n${daftarProduk}\n\nTotal  : ${formatHarga(totalHarga)}\n\nNama   : ${data.nama}\nHP     : ${data.hp}\nAlamat : ${data.alamat}${data.catatan ? `\nCatatan: ${data.catatan}` : ""}\n\nMohon konfirmasi. Terima kasih!`;
}

export function bukaWhatsApp(nomorWA: string, pesan: string): void {
  const encoded = encodeURIComponent(pesan);
  const nomor = nomorWA.replace(/[^0-9]/g, "");
  window.open(`https://wa.me/${nomor}?text=${encoded}`, "_blank");
}
