import { Router } from "express";
import { createProductController, deleteProductController, updateProductController, viewProductController } from "./product.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/", authenticate, createProductController);
router.get("/:productid", authenticate, viewProductController);
router.patch("/:productid", authenticate, updateProductController);
router.delete("/:productid", authenticate, deleteProductController);

export default router;
