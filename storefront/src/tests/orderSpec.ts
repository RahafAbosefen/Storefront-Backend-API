import { OrderModel, Order, OrderProduct } from "../models/order";

const store = new OrderModel();
let orderId: number;
let orderProductId: number;

describe("Order Model", () => {
  const TEST_ORDER: Order = {
    user_id: 1,
    status: "active",
  };

  it("should create an order", async () => {
    const order = await store.createOrder(TEST_ORDER);
    orderId = order.id!;
    expect(order.user_id).toBe(1);
    expect(order.status).toBe("active");
  });

  it("should return current order for user", async () => {
    const order = await store.currentOrder(1);
    expect(order).not.toBeNull();
    expect(order!.user_id).toBe(1);
  });

  it("should return null if user has no current order", async () => {
    const order = await store.currentOrder(999);
    expect(order).toBeNull();
  });

  it("should add product to order", async () => {
    const TEST_OP: OrderProduct = {
      order_id: orderId,
      product_id: 1,
      quantity: 2,
    };
    const op = await store.addProductToOrder(TEST_OP);
    orderProductId = op.id!;
    expect(op.quantity).toBe(2);
  });

  it("should fail to add product to non-existent order", async () => {
    const TEST_OP: OrderProduct = {
      order_id: 9999,
      product_id: 1,
      quantity: 2,
    };
    await expectAsync(store.addProductToOrder(TEST_OP)).toBeRejected();
  });

  it("should delete product from order", async () => {
    const deleted = await store.deleteOrderProduct(orderProductId);
    expect(deleted?.id).toBe(orderProductId);
  });

  it("should fail to delete non-existent product from order", async () => {
    const deleted = await store.deleteOrderProduct(9999);
    expect(deleted).toBeNull();
  });

  it("should delete order", async () => {
    const deleted = await store.deleteOrder(orderId);
    expect(deleted?.id).toBe(orderId);
  });

  it("should fail to delete non-existent order", async () => {
    const deleted = await store.deleteOrder(9999);
    expect(deleted).toBeNull();
  });
});
