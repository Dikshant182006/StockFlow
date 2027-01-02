import {
  createProduct,
  deleteProductById,
  getProductById,
  updateProductById,
} from "./product.service.js";
import {
  createProductSchema,
  updateProductSchema,
} from "./product.validation.js";
import type { Request, Response } from "express";

export const createProductController = async (req: Request, res: Response) => {
  try {
    const validation = createProductSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: false,
        message: "Invalid Product Data",
      });
    }

    const businessId = req.businessId;
    const userId = req.userId;

    if (!businessId || !userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const product = await createProduct(validation.data, businessId, userId);

    return res.status(201).json({
      success: true,
      message: "Product Created SuccessFully",
      data: product,
    });
  } catch (error) {
    console.error("Product Controller Error", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong while creating the product",
    });
  }
};

export const viewProductController = async (req: Request, res: Response) => {
  try {
    const businessId = req.businessId;
    const productId = req.params.productid;

    if (typeof productId !== "string" || typeof businessId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await getProductById(productId, businessId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: "Internal Server Error",
    });
  }
};

export const updateProductController = async (req: Request, res: Response) => {
  try {
    const productId = req.params.productid;
    const businessId = req.businessId;

    if (typeof productId !== "string" || typeof businessId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const validation = updateProductSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid product data",
      });
    }

    const updatedProduct = await updateProductById(
      productId,
      businessId,
      validation.data,
    );

    if (!updatedProduct) {
      return res.status(400).json({
        success: false,
        message: "Product not Exists",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      data: updatedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      messsage: "Internal Server Error",
    });
  }
};

export const deleteProductController = async (req: Request, res: Response) => {
  try {
    const productId = req.params.productid;
    const businessId = req.businessId;
    
    if (typeof productId !== "string" || typeof businessId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const deleteProduct = await deleteProductById(productId, businessId);

    if (!deleteProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
