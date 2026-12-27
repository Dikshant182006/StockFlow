import type { Request, Response } from "express"
import { createProductSchema } from "./product.validation.js"

export const createProduct = async (req: Request, res: Response) => {
  try {
    const validation = createProductSchema.safeParse(req.body);

    if (!validation.success) {
      throw new Error("Invalid creating product details");
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    })
  }
}
