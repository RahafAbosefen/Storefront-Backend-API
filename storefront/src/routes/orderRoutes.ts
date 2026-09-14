// src/routes/orderRoutes.ts
import express from "express";
import {
  createOrder,
  updateOrder,
  deleteOrder,
  getCurrentOrder,
  addProductToOrder,
  deleteOrderProduct,
} from "../controllers/orderController";
import { verifyAuthToken } from "../middleware/verifyAuthToken";

const router = express.Router();

// ================== Orders ==================
router.post("/", verifyAuthToken, createOrder);
router.put("/:id", verifyAuthToken, updateOrder);
router.delete("/:id", verifyAuthToken, deleteOrder);
router.get("/:user_id", verifyAuthToken, getCurrentOrder);

// ================== OrderProducts ==================
router.post("/add-product", verifyAuthToken, addProductToOrder);
router.delete("/delete-product/:id", verifyAuthToken, deleteOrderProduct);

export default router;
