import { useEffect, useState } from "react";
import { productsFetch, type Iproduct } from "../service";
import { ProductDetailsComponent } from "./ProductDetailsComponent";

export const ProductsComponent = () => {
  const [products, setProducts] = useState<Iproduct[]>([]);
  useEffect(() => {
    productsFetch().then((data) => {
      setProducts(data.products);
    });
  }, []);
  return products.map((value, index) => (
    <ProductDetailsComponent key={index} {...value} />
  ));
};
