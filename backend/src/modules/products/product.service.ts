import { type createProductInput, type updateProductInput } from "./product.validation.js";
import prisma from "../../config/primsa.js";

export const createProduct = async (
  data: createProductInput,
  businessId: string,
  userId: string,
) => {
  const { initialQuantity= 0, ...productData } = data;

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

export const getProductById = async (productId: string, businessId: string) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      businessId,
    },
    include: {
      business: {
        select: {
          name: true,
        },
      },
      inventories: {
        select: {
          quantity: true,
          store: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  if (!product) {
    return null;
  }

  return product;
};

export const updateProductById = async (productId: string, businessId: string, data: updateProductInput) => {
  const existingProduct = await prisma.product.findFirst({
    where: {
      id: productId,
      businessId,
      isActive: true,
    }
  })

  if (!existingProduct) {
    return null;
  }

  const updateProduct = await prisma.product.update({
    where: {
      id: existingProduct.id
    },
    data,
  })

  return updateProduct;
}

export const deleteProductById = async (productId: string, businessId: string) => {
  const existingProduct = await prisma.product.findFirst({
    where: {
      id: productId,
      businessId,
      isActive: true,
    }
  })

  if (!existingProduct) {
    return null;
  }

  const deletedProduct = await prisma.product.update({
    where: {
      id: existingProduct.id,
    },
    data: {
      isActive: false,
    }
  })

  return deletedProduct;
}
