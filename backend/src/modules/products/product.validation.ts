import z from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(50),
  sku: z.string().trim().optional(),
  barcode: z.string().trim().optional(),
  description: z.string().trim().optional(),
  category: z.string().trim().optional(),
  unit: z.string().trim().max(10).default("pcs"),
  costPrice: z.number().nonnegative(),
  sellingPrice: z.number().nonnegative(),
  lowStockThreshold: z.number().int().nonnegative().default(5),
  initialQuantity: z.number().int().nonnegative().default(0),
});

export const updateProductSchema = z.object({
  name: z.string().trim().min(2).max(50).optional(),
  sku: z.string().trim().min(2).max(50).optional(),
  barcode: z.string().trim().min(2).max(50).optional(),
  description: z.string().trim().min(5).max(500).optional(),
  category: z.string().trim().optional(),
  unit: z.string().trim().min(1).max(10).optional(),
  costPrice: z.number().nonnegative().optional(),
  sellingPrice: z.number().nonnegative().optional(),
  lowStockThreshold: z.number().nonnegative().optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At Least all fields are required",
  }
);

export type createProductInput = z.infer<typeof createProductSchema>
export type updateProductInput = z.infer<typeof updateProductSchema>
