// src/models/userModel.ts
import pool from "../setupDB";
import bcrypt from "bcrypt";

export type User = {
  id?: number;
  firstname: string;
  lastname: string;
  password: string;
};

const SALT_ROUNDS = 10;

export class UserModel {
  async index(): Promise<User[]> {
    const conn = await pool.connect();
    try {
      const sql = "SELECT id, firstname, lastname FROM users";
      const result = await conn.query(sql);
      return result.rows;
    } catch (err) {
      throw new Error(`Could not get users. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async show(id: number): Promise<User | null> {
    const conn = await pool.connect();
    try {
      const sql = "SELECT id, firstname, lastname FROM users WHERE id=$1";
      const result = await conn.query(sql, [id]);
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not find user ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async create(user: User): Promise<User> {
    const conn = await pool.connect();
    try {
      const hashedPassword = await bcrypt.hash(user.password, SALT_ROUNDS);
      const sql = `
                  INSERT INTO users (firstname, lastname, password)
                  VALUES($1, $2, $3)
                  RETURNING id, firstname, lastname
                  `;
      const result = await conn.query(sql, [
        user.firstname,
        user.lastname,
        hashedPassword,
      ]);
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not add new user. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async update(id: number, user: Partial<User>): Promise<User | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        `UPDATE users SET firstname=$1, lastname=$2, password=$3 WHERE id=$4 RETURNING *`,
        [user.firstname, user.lastname, user.password, id]
      );
      return result.rows[0] || null;
    } finally {
      conn.release();
    }
  }

  async delete(id: number): Promise<User | null> {
    const conn = await pool.connect();
    try {
      const result = await conn.query(
        "DELETE FROM users WHERE id=$1 RETURNING *",
        [id]
      );
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Could not delete user ${id}. Error: ${err}`);
    } finally {
      conn.release();
    }
  }

  async authenticate(
    firstname: string,
    lastname: string,
    password: string
  ): Promise<User | null> {
    const conn = await pool.connect();
    try {
      const sql = "SELECT * FROM users WHERE firstname=$1 AND lastname=$2";
      const result = await conn.query(sql, [firstname, lastname]);

      if (result.rows.length) {
        const user = result.rows[0];
        const isValid = await bcrypt.compare(password, user.password);
        if (isValid) {
          return user;
        }
      }
      return null;
    } catch (err) {
      throw new Error(`Unable to authenticate user. Error: ${err}`);
    } finally {
      conn.release();
    }
  }
}
