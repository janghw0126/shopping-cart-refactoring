import type { Product } from "../domain/Product";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  createProduct(name: string, price: string): Promise<Product>;
  deleteProduct(id: number): Promise<void>;
}
