import express from "express";
import { ProductRepository } from "./repository/productRepository.js";
import { ProductService } from "./service/productService.js";
import { ProductController } from "./controller/productController.js";
import { createProductRouter } from "./router/productRouter.js";

const app = express();
app.use(express.json());

const productRepository = new ProductRepository();
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

app.use("/products", createProductRouter(productController));

export default app;
