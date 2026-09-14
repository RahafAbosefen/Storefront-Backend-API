# API Requirements

The company stakeholders want to create an online storefront to showcase their great product ideas. Users need to be able to browse an index of all products, see the specifics of a single product, and add products to an order that they can view in a cart page. You have been tasked with building the API that will support this application, and your coworker is building the frontend.

These are the notes from a meeting with the frontend developer that describe what endpoints the API needs to supply, as well as data shapes the frontend and backend have agreed meet the requirements of the application.

## API Endpoints

## Products Endpoints

| Action | RESTful Route | HTTP Verb | Token Required |
| ------ | ------------- | --------- | -------------- |
| Index  | /products     | GET       | No             |
| Show   | /products/:id | GET       | No             |
| Create | /products     | POST      | Yes            |
| Update | /products/:id | PUT       | Yes            |
| Delete | /products/:id | DELETE    | Yes            |

## Users Endpoints

| Action       | RESTful Route       | HTTP Verb | Token Required |
| ------------ | ------------------- | --------- | -------------- |
| Index        | /users              | GET       | Yes            |
| Show         | /users/:id          | GET       | Yes            |
| Create       | /users              | POST      | Yes            |
| Authenticate | /users/authenticate | POST      | No             |
| Update       | /users/:id          | PUT       | Yes            |
| Delete       | /users/:id          | DELETE    | Yes            |

## Orders Endpoints

| Action                    | RESTful Route              | HTTP Verb | Token Required |
| ------------------------- | -------------------------- | --------- | -------------- |
| Current Order by User     | /orders/:userId/           | GET       | Yes            |
| Create Order              | /orders                    | POST      | Yes            |
| Add Product to Order      | /orders/add-product        | POST      | Yes            |
| Delete Product from Order | /orders/delete-product/:id | DELETE    | Yes            |
| Update Order Status       | /orders/:id                | PUT       | Yes            |
| Delete Order              | /orders/:id                | DELETE    | Yes            |

## Database Schema

### Users

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  "firstName" VARCHAR(100) NOT NULL,
  "lastName" VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

### Products

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Orders

```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Order_Products

```sql
CREATE TABLE order_products (
  id SERIAL PRIMARY KEY,
  order_id INT NOT NULL REFERENCES orders(id),
  product_id INT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL
);
```
