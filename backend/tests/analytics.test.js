const request = require("supertest");
const app = require("../app");
const { login } = require("./helpers");

describe("Analytics Routes", () => {
    let adminCookie;

    beforeAll(async () => {
        adminCookie = await login("admin@restaurant.com", "admin123");
    });

    it("should fetch admin overview", async () => {
        const res = await request(app)
            .get("/api/analytics/admin/overview")
            .set("Cookie", adminCookie);

        expect(res.statusCode).toBe(200);
        expect(res.body.data.totalOrders).toBeDefined();
    });
});
