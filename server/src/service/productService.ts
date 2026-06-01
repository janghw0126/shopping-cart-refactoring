import { Product } from "../types/product.js";
import { ProductRepository } from "../repository/productRepository.js";

export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  getAll(): Product[] {
    return this.productRepository.findAll();
  }

  create(name: unknown, price: unknown): Product {
    if (typeof name !== "string" || name.length === 0 || name.length > 100) {
      throw new RangeError("상품명은 1~100자여야 합니다");
    }
    if (typeof price !== "number" || price <= 0) {
      throw new RangeError("가격은 0보다 커야 합니다");
    }
    return this.productRepository.save({ name, price });
  }

  delete(id: number): void {
    const deleted = this.productRepository.deleteById(id);
    if (!deleted) {
      throw new ReferenceError("상품을 찾을 수 없습니다");
    }
  }
}
