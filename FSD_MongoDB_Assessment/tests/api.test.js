const request = require("supertest");
const app = require("../src/app");

describe("API basic checks", () => {
  test("GET / returns API information", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.modules).toContain("Products");
  });

  test("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("unknown route returns 404", async () => {
    const res = await request(app).get("/not-a-route");
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
