import { Product } from "@/types/product";

export function getHargaJual(product: Product): number {
  const hargaCoret = parseFloat(product.harga_coret);
  const basePrice = parseFloat(product.base_price);
  return hargaCoret > 0 ? hargaCoret : basePrice;
}

export function getHargaCoret(product: Product): number | null {
  const hargaCoret = parseFloat(product.harga_coret);
  return hargaCoret > 0 ? parseFloat(product.base_price) : null;
}

export function adaDiskon(product: Product): boolean {
  return parseFloat(product.harga_coret) > 0;
}

export function hitungDiskonPersen(product: Product): number {
  if (!adaDiskon(product)) return 0;
  const base = parseFloat(product.base_price);
  const jual = parseFloat(product.harga_coret);
  return Math.round(((base - jual) / base) * 100);
}

export function isHabis(product: Product): boolean {
  return parseInt(product.stock, 10) === 0;
}

export function formatHarga(angka: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    minimumFractionDigits: 0,
  }).format(angka);
}

export function formatHargaIDR(angka: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}
