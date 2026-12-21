# Storefront Backend Project

## Description

This project is a backend API for an online storefront, managing users, products, and orders.  
It is built using Node.js, Express, and PostgreSQL.  
The API supports JWT authentication and includes tests for all models and endpoints.

## Getting Started

This repo contains a basic Node and Express app to get you started in constructing an API. To get started, clone this repo and run `yarn` in your terminal at the project root.

## Required Technologies

Your application must make use of the following libraries:

- Postgres for the database => 14
- Node/Express for the application logic
- dotenv from npm for managing environment variables
- db-migrate from npm for migrations
- jsonwebtoken from npm for working with JWTs
- jasmine from npm for testing

## Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/RahafAbosefen/Storefront-Backend-API.git
cd Storefront-Backend-API/storefront
```

2. Install dependencies:

```bash
yarn install
```

3. Set up the database:

- Create a new PostgreSQL database.
- Configure the .env file with your environment variables:

```bash
# PostgreSQL DB Config
DB_HOST=postgres
DB_PORT=5432
DB_NAME=storefront
DB_USER=postgres
DB_PASSWORD=your_password

# TOKEN Secret
TOKEN_SECRET=your_token_secret

# Docker/Postgres
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=storefront

# Bcrypt Pepper
BCRYPT_PASSWORD=your_pepper
```

4. Run migrations or manually create tables:

```bash
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  "firstName" VARCHAR(100) NOT NULL,
  "lastName" VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_products (
  id SERIAL PRIMARY KEY,
  order_id INT NOT NULL REFERENCES orders(id),
  product_id INT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL
);
```

## Running the App

### Locally

```bash
yarn watch    # Run the server with hot reload
yarn start    # Run the server normally
```

### Using Docker

```bash
# Build and start containers:
docker-compose up --build
docker-compose up
docker-compose up -d # Run the server in backend
# Check running containers:
docker ps
# Stop containers:
docker-compose down

```

## Testing

### Model Tests

- Run tests inside Docker container

```bash
docker exec -it <app-container> sh
yarn test
```

## Usage

- Start the app (in development/watch mode):

```bash
yarn watch
```

- All model tests must pass without errors.

### Endpoint Tests

- Use Postman to run API endpoint tests.
- Make sure to create the necessary users and products before testing endpoints.

## Access endpoints:

- POST /users - Create a new user [token required]

- POST /users/authenticate - Login and get JWT token

- GET /users - List all users [token required]

- GET /users/:id - Get user by id [token required]

- PUT /users/:id - update user [token required]

- DELETE /users/:id - delete user [token required]

### Products

- GET /products - List all products

- GET /products/:id - Get product by id

- POST /products - Create a new product [token required]

- PUT /products/:id - update product [token required]

- DELETE /products/:id - delete product [token required]

### Orders

- POST /orders - Create a new order [token required]

- GET /orders/:userId - Get current order for user [token required]

- PUT /orders/:id - update order status [token required]

- DELETE /orders/:id - delete order [token required]

### Orders-Product

- POST /orders/add-product - Add product to order [token required]

- DELETE /orders/delete-product/:id - Remove product from order [token required]

## Notes

- Ensure your .env matches your PostgreSQL container settings.
- For Docker builds, multi-stage builds are used to speed up build times.
- All sensitive information like passwords are hashed using bcrypt.
