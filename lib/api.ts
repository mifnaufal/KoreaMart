import axios from "axios";
import { Product } from "@/types/product";

export const BASE_IMG =
  process.env.NEXT_PUBLIC_BASE_IMG || "https://api.vadr.my.id/halalmart/";

const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

function normalizeString(value: unknown): string {
  if (value == null) return "";
  return String(value);
}

function normalizeProduct(raw: unknown): Product {
  const item = (raw ?? {}) as Record<string, unknown>;
  const rawImages = Array.isArray(item.images) ? item.images : [];

  return {
    id: normalizeString(item.id),
    sku: item.sku == null ? null : normalizeString(item.sku),
    category_id: normalizeString(item.category_id),
    category_name: normalizeString(item.category_name),
    name: normalizeString(item.name),
    description: normalizeString(item.description),
    image_url: normalizeString(item.image_url),
    base_price: normalizeString(item.base_price),
    harga_coret: normalizeString(item.harga_coret),
    stock: normalizeString(item.stock),
    berat_gram: normalizeString(item.berat_gram),
    created_at: normalizeString(item.created_at),
    images: rawImages.map((image) => {
      const normalizedImage = (image ?? {}) as Record<string, unknown>;
      return {
        id: normalizeString(normalizedImage.id),
        image_url: normalizeString(normalizedImage.image_url),
        created_at: normalizeString(normalizedImage.created_at),
      };
    }),
  };
}

function extractCategories(products: Product[]): string[] {
  const categories = new Set(products.map((product) => product.category_name).filter(Boolean));
  return ["Semua", ...Array.from(categories).sort()];
}

export async function fetchProducts(
  category?: string,
  search?: string,
  signal?: AbortSignal,
) {
  const params: Record<string, string> = {};
  if (search) params.search = search;

  const { data } = await api.get<unknown[]>("/products", { params, signal });
  const products = Array.isArray(data) ? data.map(normalizeProduct) : [];
  const filteredData = category && category !== "Semua"
    ? products.filter((product) => product.category_name === category)
    : products;

  return {
    data: filteredData,
    total: filteredData.length,
    categories: extractCategories(products),
  };
}

export async function fetchProductById(id: string) {
  const { data } = await api.get<unknown[]>("/products", {
    params: { id },
  });
  const products = Array.isArray(data) ? data.map(normalizeProduct) : [];
  const product = products.find((item) => item.id === id);
  if (!product) {
    throw new Error(`Product with id ${id} not found`);
  }
  return product;
}

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<unknown[]>("/products");
  const products = Array.isArray(data) ? data.map(normalizeProduct) : [];
  return extractCategories(products);
}
