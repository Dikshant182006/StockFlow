import { error } from "console";
import { createProduct } from "./product.service.js";
import { createProductSchema } from "./product.validation.js";
import type { Request, Response } from "express";

export const createProductController = async (req: Request, res: Response) => {
  try {
    const validation = createProductSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: false,
        message: "Invalid Product Data",
        error
      });
    }

    const businessId = req.businessId;
    const userId = req.userId;  

    if (!businessId || !userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        error
      })
    }

    const product = await createProduct(
      validation.data,
      businessId,
      userId,
    )

    return res.status(200).json({
      success: true,
      message: "Product Created SuccessFully",
      data: product,
    })
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong while creating the product",
    });
  }
};
