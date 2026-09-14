import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/userRoutes";
import productRoutes from "./routes/productRoutes";
import orderRoutes from "./routes/orderRoutes";

const app: express.Application = express();
const address: string = "0.0.0.0:3000";

app.use(bodyParser.json());

// Test route
app.get("/", function (req: Request, res: Response) {
  res.send("Hello World!");
});

// Main routes
app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

app.listen(3000, function () {
  console.log(`starting app on: ${address}`);
});
