import { BACKEND_URL } from "./config/config";

// Намуди (тип) як маҳсулот, ки аз API меояд
export type Product = {
  id: number;
  productName: string;
  image: string;
  color: string;
  price: number;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  categoryId: number;
  categoryName: string;
};

// Намуди (тип) ҷузъиёти пурраи як маҳсулот (аз get-product-by-id)
export type ProductDetail = {
  id: number;
  productName: string;
  description: string;
  brand: string;
  color: string;
  price: number;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  code: string;
  weight: string;
  size: string;
  images: { id: number; images: string }[];
};

// Суроғаи пурраи расмро месозад (API танҳо номи файлро медиҳад)
export function imageUrl(image: string) {
  return `${BACKEND_URL}/images/${image}`;
}

// Натиҷаи саҳифабандишуда
export type ProductsPage = {
  products: Product[];
  pageNumber: number;
  totalPage: number;
  totalRecord: number;
};

// GET — гирифтани рӯйхати маҳсулот (бо саҳифабандӣ)
export async function getProducts(
  pageNumber = 1,
  pageSize = 12
): Promise<ProductsPage> {
  const res = await fetch(
    `${BACKEND_URL}/Product/get-products?PageNumber=${pageNumber}&PageSize=${pageSize}`,
    { cache: "no-store" } // ҳамеша маълумоти нав гирад
  );

  if (!res.ok) {
    throw new Error("Хато ҳангоми гирифтани маҳсулот");
  }

  const json = await res.json();
  return {
    products: json.data.products, // маълумоти асосӣ дар data.products аст
    pageNumber: json.pageNumber,
    totalPage: json.totalPage,
    totalRecord: json.totalRecord,
  };
}

// GET — гирифтани як маҳсулот аз рӯи id
export async function getProductById(id: number): Promise<ProductDetail> {
  const res = await fetch(`${BACKEND_URL}/Product/get-product-by-id?id=${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Маҳсулот ёфт нашуд");
  }

  const json = await res.json();
  return json.data;
}