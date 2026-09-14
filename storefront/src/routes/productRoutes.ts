import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";
import { verifyAuthToken } from "../middleware/verifyAuthToken";

const router = express.Router();

router.post("/", verifyAuthToken, createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", verifyAuthToken, updateProduct);
router.delete("/:id", verifyAuthToken, deleteProduct);

export default router;
