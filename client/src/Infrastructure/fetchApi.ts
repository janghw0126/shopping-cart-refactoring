import type { Product } from "../domain/Product";
import type { ProductRepository } from "../Repository/ProductRepository";

export const fetchApi: ProductRepository = {
  async findAll() {
    const response = await fetch("/products");
    return response.json();
  },

  async createProduct(name: string, price: string): Promise<Product> {
    const response = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    });
    return response.json();
  },

  async deleteProduct(id: number): Promise<void> {
    await fetch(`/products/${id}`, { method: "DELETE" });
  },
};
