const request = require("supertest");
const app = require("../app");
const { login } = require("./helpers");

describe("User Routes", () => {
    let cookie;

    beforeAll(async () => {
        cookie = await login("customer2@mail.com", "customer123");
    });

    it("should get own profile", async () => {
        const res = await request(app)
            .get("/api/users/me")
            .set("Cookie", cookie);

        expect(res.statusCode).toBe(200);
        expect(res.body.user.email).toBe("customer2@mail.com");
    });
});
