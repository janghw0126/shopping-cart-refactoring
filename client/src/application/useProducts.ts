import { useState, useEffect } from "react";
import { validateProduct } from "../domain/Product";

import type { Product } from "../domain/Product";
import type { ProductRepository } from "../repository/ProductRepository";

export function useProducts(api: ProductRepository) {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.findAll().then(setProducts);
  }, []);

  const addProduct = async (name: string, price: string) => {
    const errorMessage = validateProduct(name, price);

    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    setError("");

    const product = await api.createProduct(name, price);
    setProducts((prev) => [...prev, product]);
  };

  const deleteProduct = async (id: number) => {
    await api.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    products,
    addProduct,
    deleteProduct,
    error,
  };
}
