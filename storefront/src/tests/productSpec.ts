import { ProductModel, Product } from "../models/product";

const store = new ProductModel();
const TEST_PRODUCT: Product = {
  name: "Test Product",
  price: 99.99,
  category: "Test",
};

describe("Product Model", () => {
  let productId: number;

  it("should return null for non-existent product", async () => {
    const product = await store.show(9999);
    expect(product).toBeNull();
  });

  it("should create a product", async () => {
    const result = await store.create(TEST_PRODUCT);
    productId = result.id!;
    expect(result.name).toBe("Test Product");
  });

  it("should return all products", async () => {
    const products = await store.index();
    expect(products.length).toBeGreaterThan(0);
  });

  it("should return product by id", async () => {
    const product = await store.show(productId);
    expect(product?.id).toBe(productId);
  });

  it("should delete a product", async () => {
    const deleted = await store.delete(productId);
    expect(deleted?.id).toBe(productId);
  });
  it("should return null when deleting non-existent product", async () => {
    const deleted = await store.delete(9999);
    expect(deleted).toBeNull();
  });
});
