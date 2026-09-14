import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UserModel, User } from "../models/user";

const store = new UserModel();
const TOKEN_SECRET = process.env.TOKEN_SECRET as string;

export const createUser = async (req: Request, res: Response) => {
  try {
    const newUser: User = req.body;
    const user = await store.create(newUser);
    const token = jwt.sign({ userId: user.id }, TOKEN_SECRET);
    res.status(201).json({ user, token });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const authenticateUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, password } = req.body;
    const user = await store.authenticate(firstName, lastName, password);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ userId: user.id }, TOKEN_SECRET);
    res.json({ user, token });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await store.index();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await store.show(Number(req.params.id));
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const userIdFromToken = (req as any).user.userId;
    if (Number(req.params.id) !== userIdFromToken)
      return res
        .status(403)
        .json({ error: "You can only update your own account" });

    const updated = await store.update(Number(req.params.id), req.body);
    if (!updated) return res.status(404).json({ error: "User not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userIdFromToken = (req as any).user.userId;
    if (Number(req.params.id) !== userIdFromToken)
      return res
        .status(403)
        .json({ error: "You can only delete your own account" });

    const deleted = await store.delete(Number(req.params.id));
    if (!deleted) return res.status(404).json({ error: "User not found" });
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
