const request = require("supertest");
const app = require("../app");
const { login } = require("./helpers");

describe("Reservation Routes", () => {
    let cookie;
    let branchId;

    beforeAll(async () => {
        cookie = await login("customer1@mail.com", "customer123");
        const branches = await request(app).get("/api/branches");
        branchId = branches.body.branches[0]._id;
    });

    it("should create reservation", async () => {
        const res = await request(app)
            .post("/api/reservations")
            .set("Cookie", cookie)
            .send({
                branch: branchId,
                reservationDate: new Date(),
                numberOfGuests: 4,
            });

        expect(res.statusCode).toBe(201);
    });
});
