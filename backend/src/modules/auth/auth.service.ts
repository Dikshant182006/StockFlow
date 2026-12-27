import prisma from "../../config/primsa.js";
import type { LoginInput, RegisterInput } from "./auth.validation.js";
import bcrypt from "bcrypt";

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    return null;
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  const result = await prisma.$transaction(async (tx) => {
    const business = await tx.business.create({
      data: {
        name: data.businessName,
      },
    });

    const user = await tx.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash,
        role: "OWNER",
        businessId: business.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        businessId: true,
        createdAt: true,
      },
    });

    const store = await tx.store.create({
      data: {
        name: "Main Store",
        isDefault: true,
        businessId: business.id,
      },
    });

    return {
      user,
      business,
      store,
    };
  });

  return result;
};

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    }
  })

  if (!user) {
    return null;
  }

  const isPasswordHashed = await bcrypt.compare(
    data.password,
    user.passwordHash,
  )

  if (!isPasswordHashed) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    businessId: user.businessId,
  }
}
