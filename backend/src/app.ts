import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "StockFlow is working correctly"
  });
});

export default app;
