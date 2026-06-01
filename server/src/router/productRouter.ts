import { Router } from "express";
import { ProductController } from "../controller/productController.js";

export function createProductRouter(controller: ProductController): Router {
  const router = Router();

  router.get("/", controller.getAll);
  router.post("/", controller.create);
  router.delete("/:id", controller.delete);

  return router;
}
