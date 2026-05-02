const request = require("supertest");
const app = require("./app"); 
const { AppDataSource } = require("./data-source"); 

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
});

afterAll(async () => {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
});

describe("POST /users Integration Test", () => {
  let createdUserId = null;

  afterEach(async () => {
    if (createdUserId) {
      const repo = AppDataSource.getRepository("User");
      await repo.delete(createdUserId);
      createdUserId = null;
    }
  });

  it("should create a new user and store in the database", async () => {
    const newUserPayload = { name: "Test User" };

    const response = await request(app)
      .post("/users")
      .send(newUserPayload)
      .expect(200);

    expect(response.body).toHaveProperty("id");
    expect(response.body.name).toBe(newUserPayload.name);

    createdUserId = response.body.id;

    const repo = AppDataSource.getRepository("User");
    const userInDb = await repo.findOneBy({ id: createdUserId });

    expect(userInDb).toBeTruthy();
    expect(userInDb.id).toBe(createdUserId);
    expect(userInDb.name).toBe(newUserPayload.name);
  });
});