import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import productRoutes from "./modules/products/product.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    message: "StockFlow API is running",
  });
});

app.use("/api/v1/auth", authRoutes);
app.use('/api/v1/products', productRoutes);

export default app;
