// src/controllers/orderController.ts
import { Request, Response } from "express";
import { OrderModel, Order, OrderProduct } from "../models/order";

const model = new OrderModel();
// ================== Orders ==================
export const createOrder = async (req: Request, res: Response) => {
  try {
    const order: Order = req.body;
    const newOrder = await model.createOrder(order);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const updatedOrder = await model.updateOrder(orderId, req.body);
    if (!updatedOrder)
      return res.status(404).json({ error: "Order not found" });
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const deletedOrder = await model.deleteOrder(orderId);
    if (!deletedOrder)
      return res.status(404).json({ error: "Order not found" });
    res.json(deletedOrder);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getCurrentOrder = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.user_id);
    const order = await model.currentOrder(userId);
    if (!order) {
      res.status(404).json({ error: "Active order not found for this user" });
      return;
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

// ================== OrderProducts ==================

export const addProductToOrder = async (req: Request, res: Response) => {
  try {
    const orderProduct: OrderProduct = req.body;
    const addedProduct = await model.addProductToOrder(orderProduct);
    res.status(201).json(addedProduct);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const deleteOrderProduct = async (req: Request, res: Response) => {
  try {
    const opId = Number(req.params.id);
    const deleted = await model.deleteOrderProduct(opId);
    if (!deleted)
      return res.status(404).json({ error: "Order product not found" });
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
