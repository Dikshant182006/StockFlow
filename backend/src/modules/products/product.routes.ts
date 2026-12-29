import { Router } from "express";
import { createProductController } from "./product.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/", authenticate, createProductController);

export default router;
