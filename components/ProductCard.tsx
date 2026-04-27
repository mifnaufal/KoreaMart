"use client";

import Image from "next/image";
import Link from "next/link";
import { BASE_IMG } from "@/lib/api";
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

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, updateQty, items } = useCart();
  const item = items.find((i) => i.product.id === product.id);
  const habis = isHabis(product);

  return (
    <article className="hf-card hf-animate-slide rounded-xl p-2.5 sm:p-3">
      <Link
        href={`/produk/${product.id}`}
        className="relative block aspect-square w-full overflow-hidden rounded-lg border-2 border-[#1f130e] bg-gray-100"
      >
        <Image
          src={`${BASE_IMG}${product.image_url}`}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width:768px) 50vw, 25vw"
        />
        {habis && (
          <span className="absolute right-1.5 top-1.5 rounded bg-red-600 px-2 py-0.5 text-xs font-bold uppercase text-white">
            Habis
          </span>
        )}
        {adaDiskon(product) && (
          <span className="absolute left-1.5 top-1.5 rounded bg-[#ffe14a] px-2 py-0.5 text-xs font-black text-black">
            -{hitungDiskonPersen(product)}%
          </span>
        )}
      </Link>
      <h3 className="mt-2 line-clamp-2 text-sm font-bold uppercase text-[#1f130e] sm:text-[15px]">
        {product.name}
      </h3>
      <div className="mt-1.5">
        {getHargaCoret(product) && (
          <p className="text-xs font-semibold text-[#7e5f4d] line-through">
            {formatHarga(getHargaCoret(product) as number)}
          </p>
        )}
        <p className="hf-display text-2xl leading-none text-[#ff5a00] sm:text-3xl">
          {formatHarga(getHargaJual(product))}
        </p>
        <p className="text-[10px] font-semibold text-[#7e5f4d]">{formatHargaIDR(getHargaJual(product))}</p>
      </div>
      {!item ? (
        <button
          className="mt-2.5 w-full rounded-lg border-2 border-[#1f130e] bg-[#ff5a00] px-2 py-2.5 text-sm font-bold uppercase text-white active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-gray-300 sm:text-base"
          onClick={() => addItem(product)}
          disabled={habis}
        >
          {habis ? "Stok Habis" : "+ Keranjang"}
        </button>
      ) : (
        <div className="mt-2.5 flex items-center justify-between rounded-lg border-2 border-[#1f130e] bg-[#fff7e8] p-1.5">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1f130e] text-xl font-bold transition active:scale-95 active:bg-[#ffd9bd] sm:h-12 sm:w-12 sm:text-2xl"
            onClick={() => updateQty(product.id, item.qty - 1)}
          >
            −
          </button>
          <span className="text-lg font-bold text-[#1f130e] sm:text-xl">{item.qty}</span>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1f130e] text-xl font-bold transition active:scale-95 active:bg-[#ffd9bd] sm:h-12 sm:w-12 sm:text-2xl"
            onClick={() => updateQty(product.id, item.qty + 1)}
            disabled={habis}
          >
            +
          </button>
        </div>
      )}
    </article>
  );
}
