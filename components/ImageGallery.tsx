"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { BASE_IMG } from "@/lib/api";

interface ImageGalleryProps {
  product: Product;
}

export default function ImageGallery({ product }: ImageGalleryProps) {
  const allImages = useMemo(() => {
    const extra = product.images?.map((img) => img.image_url) || [];
    return [product.image_url, ...extra].filter(Boolean);
  }, [product]);
  const [active, setActive] = useState(0);

  return (
    <div className="hf-card rounded-3xl p-3">
      <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={`${BASE_IMG}${allImages[active]}`}
          alt={product.name}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {allImages.map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 transition ${
              idx === active ? "border-[#C8410A]" : "border-transparent opacity-70 hover:opacity-100"
            }`}
            onClick={() => setActive(idx)}
          >
            <Image src={`${BASE_IMG}${img}`} alt={`${product.name}-${idx}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
