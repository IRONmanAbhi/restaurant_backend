const request = require("supertest");
const app = require("../app");

describe("Offer Routes", () => {
    it("should fetch active offers", async () => {
        const res = await request(app).get("/api/offers");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.offers)).toBe(true);
    });
});
