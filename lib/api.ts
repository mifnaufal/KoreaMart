import axios from "axios";
import { Product } from "@/types/product";

export const BASE_IMG =
  process.env.NEXT_PUBLIC_BASE_IMG || "https://api.vadr.my.id/halalmart/";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.vadr.my.id/halalmart",
  timeout: 15000,
});

export async function fetchProducts(category?: string, search?: string) {
  const params: Record<string, string> = {};
  if (search) params.search = search;
  
  const { data } = await api.get<Product[]>("/products.php", { params });
  return { data, total: data.length };
}

export async function fetchProductById(id: string) {
  const { data } = await api.get<Product[]>("/products.php", {
    params: { id },
  });
  const product = data.find((p) => p.id === id);
  if (!product) {
    throw new Error(`Product with id ${id} not found`);
  }
  return product;
}

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<Product[]>("/products.php");
  const categories = new Set(data.map((p) => p.category_name).filter(Boolean));
  return ["Semua", ...Array.from(categories).sort()];
}
