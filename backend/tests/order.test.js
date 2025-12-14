const request = require("supertest");
const app = require("../app");
const { login } = require("./helpers");

describe("Order Routes", () => {
    let cookie;
    let branchId;
    let menuItemId;

    beforeAll(async () => {
        cookie = await login("customer1@mail.com", "customer123");

        const branches = await request(app).get("/api/branches");
        branchId = branches.body.branches[0]._id;

        const menu = await request(app).get(`/api/menu/branch/${branchId}`);
        menuItemId = menu.body.items[0]._id;
    });

    it("should create order", async () => {
        const res = await request(app)
            .post("/api/orders")
            .set("Cookie", cookie)
            .send({
                branch: branchId,
                items: [{ menuItem: menuItemId, quantity: 2 }],
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.order.totalAmount).toBeGreaterThan(0);
    });
});
