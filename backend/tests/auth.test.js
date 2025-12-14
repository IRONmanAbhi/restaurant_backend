const request = require("supertest");
const app = require("../app");

describe("Auth Routes", () => {
    it("should register user", async () => {
        const res = await request(app).post("/api/auth/register").send({
            name: "Customer 6",
            email: "customer6@mail.com",
            password: "customer123",
        });

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);
    });

    it("should login user", async () => {
        const res = await request(app).post("/api/auth/login").send({
            email: "customer6@mail.com",
            password: "customer123",
        });

        expect(res.statusCode).toBe(200);
        expect(res.headers["set-cookie"]).toBeDefined();
    });
});
