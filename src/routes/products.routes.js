import { Router } from "express";
import { ProductsController } from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", ProductsController.getAll);
router.get("/:id", ProductsController.getById);
router.post("/create", verifyToken, ProductsController.create);
router.delete("/:id", verifyToken, ProductsController.remove);

export default router;