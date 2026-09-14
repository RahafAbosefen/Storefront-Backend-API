import express from "express";
import {
  createUser,
  authenticateUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController";
import { verifyAuthToken } from "../middleware/verifyAuthToken";

const router = express.Router();

router.post("/", verifyAuthToken, createUser);
router.post("/authenticate", authenticateUser);

router.get("/", verifyAuthToken, getAllUsers);
router.get("/:id", verifyAuthToken, getUserById);
router.put("/:id", verifyAuthToken, updateUser);
router.delete("/:id", verifyAuthToken, deleteUser);

export default router;
