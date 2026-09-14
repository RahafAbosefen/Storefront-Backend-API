import { UserModel, User } from "../models/user";
import jwt from "jsonwebtoken";

const store = new UserModel();
const TEST_USER: User = {
  firstname: "Test",
  lastname: "User",
  password: "password123",
};

describe("User Model", () => {
  let userId: number;

  it("should create a new user", async () => {
    const result = await store.create({
      firstname: "Test",
      lastname: "User",
      password: "password123",
    });
    userId = result.id!;
    expect(result.firstname).toBe("Test");
    expect(result.lastname).toBe("User");
  });

  it("should authenticate user", async () => {
    const result = await store.authenticate(
      TEST_USER.firstname,
      TEST_USER.lastname,
      TEST_USER.password
    );
    expect(result?.id).toBe(userId);
  });

  it("should fail authentication with wrong password", async () => {
    const result = await store.authenticate(
      TEST_USER.firstname,
      TEST_USER.lastname,
      "wrongpassword"
    );
    expect(result).toBeNull();
  });

  it("should fail authentication for non-existent user", async () => {
    const result = await store.authenticate("No", "User", "password");
    expect(result).toBeNull();
  });

  it("should return all users", async () => {
    const users = await store.index();
    expect(users.length).toBeGreaterThan(0);
  });

  it("should return null for non-existent user", async () => {
    const user = await store.show(99999);
    expect(user).toBeNull();
  });

  it("should return user by id", async () => {
    const user = await store.show(userId);
    expect(user?.id).toBe(userId);
  });

  it("should update user", async () => {
    const updated = await store.update(userId, {
      firstname: "Updated",
      lastname: "User",
      password: "newpassword",
    });
    expect(updated?.firstname).toBe("Updated");
  });

  it("should delete user", async () => {
    const deleted = await store.delete(userId);
    expect(deleted?.id).toBe(userId);
  });

  it("should return null when deleting non-existent user", async () => {
    const deleted = await store.delete(99999);
    expect(deleted).toBeNull();
  });
});
