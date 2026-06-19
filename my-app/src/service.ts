export type Datatype = {
  products: Iproduct[];
  total: number;
  skip: number;
  limit: number;
};
export interface Iproduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: { width: number; height: number; depth: number };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
}

export async function productsFetch(): Promise<Datatype> {
  const response = await fetch("https://dummyjson.com/products");
  const data: Datatype = await response.json();
  return data;
}
