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

export type createProductInput = z.infer<typeof createProductSchema>
