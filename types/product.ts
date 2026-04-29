export interface ProductImage {
  id: string;
  image_url: string;
  created_at: string;
}

export interface Product {
  id: string;
  sku: string | null;
  category_id: string;
  category_name: string;
  name: string;
  description: string;
  image_url: string;
  base_price: string;
  harga_coret: string;
  stock: string;
  berat_gram: string;
  created_at: string;
  images: ProductImage[];
}
