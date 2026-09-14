// src/models/order.ts
import pool from "../setupDB";

export type Order = {
  id?: number;
  user_id: number;
  status?: string;
};

export type OrderProduct = {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
};

export class OrderModel {
  async createOrder(order: Order): Promise<Order> {
    const conn = await pool.connect();
    try {
      const sql =
        "INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *";
      const result = await conn.query(sql, [
        order.user_id,
        order.status || "active",
      ]);

      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not get order. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async addProductToOrder(op: OrderProduct): Promise<OrderProduct> {
    const conn = await pool.connect();
    try {
      const sql =
        "INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *";
      const result = await conn.query(sql, [
        op.order_id,
        op.product_id,
        op.quantity,
      ]);

      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not add new order . Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async currentOrder(
    user_id: number
  ): Promise<(Order & { products: OrderProduct[] }) | null> {
    const conn = await pool.connect();
    try {
      const orderRes = await conn.query(
        "SELECT * FROM orders WHERE user_id=$1 AND status='active'",
        [user_id]
      );
      const order = orderRes.rows[0];
      if (!order) return null;

      const productsRes = await conn.query(
        "SELECT * FROM order_products WHERE order_id=$1",
        [order.id]
      );
      return { ...order, products: productsRes.rows };
    } catch (err) {
      throw new Error(`Could not find order. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async updateOrder(id: number, order: Partial<Order>): Promise<Order | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        `UPDATE orders SET user_id=$1, status=$2 WHERE id=$3 RETURNING *`,
        [order.user_id, order.status, id]
      );
      return result.rows[0] || null;
    } finally {
      conn.release();
    }
  }

  async deleteOrder(id: number): Promise<Order | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        "DELETE FROM orders WHERE id=$1 RETURNING *",
        [id]
      );
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not delete order ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async deleteOrderProduct(id: number): Promise<OrderProduct | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        "DELETE FROM order_products WHERE id=$1 RETURNING *",
        [id]
      );
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not delete order to product ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }
}
