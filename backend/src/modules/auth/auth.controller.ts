import { registerSchema } from "./auth.validation.js"
import { registerUser } from "./auth.service.js";
import type { Request, Response } from "express";

export const register = async (req: Request, res: Response) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      throw new Error("Invalid registration details")
    }

    const user = await registerUser(validation.data);

    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      data: user,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}
