import { Request, Response } from "express";
import { ProductModel, Product } from "../models/product";

const store = new ProductModel();

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product: Product = req.body;
    const newProduct = await store.create(product);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await store.index();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await store.show(Number(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const updatedProduct = await store.update(Number(req.params.id), req.body);
    if (!updatedProduct)
      return res.status(404).json({ error: "Product not found" });
    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const deletedProduct = await store.delete(Number(req.params.id));
    if (!deletedProduct)
      return res.status(404).json({ error: "Product not found" });
    res.json(deletedProduct);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
