const request = require("supertest");
const app = require("../app");

describe("Branch Routes", () => {
    it("should list branches", async () => {
        const res = await request(app).get("/api/branches");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.branches)).toBe(true);
    });
});
