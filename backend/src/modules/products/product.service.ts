import { type createProductInput } from "./product.validation.js";
import prisma from "../../config/primsa.js";

export const createProduct = async (
  data: createProductInput,
  businessId: string,
  userId: string,
) => {
  const { initialQuantity, ...productData } = data;

  return await prisma.$transaction(async (tx) => {
    const defaultStore = await tx.store.findFirst({
      where: {
        businessId,
        isDefault: true,
      },
    });

    if (!defaultStore) {
      throw new Error("Default Store not found");
    }

    // Creating product
    const product = await tx.product.create({
      data: {
        ...productData,
        businessId,
      },
      include: {
        business: {
          select: {
            name: true,
          },
        },
      },
    });

    await tx.storeInventory.create({
      data: {
        businessId,
        storeId: defaultStore.id,
        productId: product.id,
        quantity: initialQuantity,
      },
    });

    if (initialQuantity > 0) {
      await tx.stockMovement.create({
        data: {
          businessId,
          storeId: defaultStore.id,
          productId: product.id,
          userId,
          quantityChange: initialQuantity,
          reason: "INITIAL_STOCK",
        },
      });
    }

    return {
      product,
    };
  });
};
