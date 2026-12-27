import z from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(6).max(50),
  sku: z.string().trim().max(50).optional(),
  description: z.string().trim().max(200).optional(),
  category: z.string().trim().max(50).optional(),
  unit: z.string().trim().min(1).max(20).default("pcs"),
  quantity: z.number().int().min(0).default(0),
  lowStockThreshold: z.number().int().min(0).default(5),
});

export type createProductInput = z.infer<typeof createProductSchema>
