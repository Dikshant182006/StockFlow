import prisma from "../../config/primsa.js";
import type { LoginInput, RegisterInput } from "./auth.validation.js";
import bcrypt from "bcrypt";

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    }
  })

  if (existingUser) {
    throw new Error("Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    }
  })

  return user;
}

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    }
  })

  if (!user) {
    throw new Error("User not register");
  }

  const isPasswordHashed = await bcrypt.compare(
    data.password,
    user.passwordHash,
  )

  if (!isPasswordHashed) {
    throw new Error("Password is not matched");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  }
}
