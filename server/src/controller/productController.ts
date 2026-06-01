import { Request, Response } from "express";
import { ProductService } from "../service/productService.js";

export class ProductController {
  constructor(private readonly productService: ProductService) {}

  getAll = (req: Request, res: Response): void => {
    const products = this.productService.getAll();
    res.status(200).json(products);
  };

  create = (req: Request, res: Response): void => {
    const { name, price } = req.body;
    try {
      const product = this.productService.create(name, price);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof RangeError) {
        res.status(400).json({ message: error.message });
        return;
      }
      throw error;
    }
  };

  delete = (req: Request, res: Response): void => {
    const id = Number(req.params.id);
    try {
      this.productService.delete(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof ReferenceError) {
        res.status(404).json({ message: error.message });
        return;
      }
      throw error;
    }
  };
}
