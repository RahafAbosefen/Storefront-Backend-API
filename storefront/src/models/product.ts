// src/models/product.ts
import pool from "../setupDB";

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string;
};

export class ProductModel {
  async index(): Promise<Product[]> {
    const conn = await pool.connect();
    try {
      const sql = "SELECT * FROM products";
      const result = await conn.query(sql);

      return result.rows;
    } catch (err) {
      throw new Error(`Could not get product. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async show(id: number): Promise<Product | null> {
    const conn = await pool.connect();
    try {
      const sql = "SELECT * FROM products WHERE id=$1";
      const result = await conn.query(sql, [id]);

      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not find product ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async create(product: Product): Promise<Product> {
    const conn = await pool.connect();
    try {
      const sql =
        "INSERT INTO products (name, price, category) VALUES($1, $2, $3) RETURNING *";
      const result = await conn.query(sql, [
        product.name,
        product.price,
        product.category,
      ]);

      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not add new product . Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async update(id: number, product: Partial<Product>): Promise<Product | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        `UPDATE products SET name=$1, price=$2, category=$3 WHERE id=$4 RETURNING *`,
        [product.name, product.price, product.category, id]
      );
      return result.rows[0] || null;
    } finally {
      conn.release();
    }
  }

  async delete(id: number): Promise<Product | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        "DELETE FROM products WHERE id=$1 RETURNING *",
        [id]
      );
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not delete product ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }
}
