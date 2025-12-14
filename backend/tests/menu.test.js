const request = require("supertest");
const app = require("../app");

describe("Menu Routes", () => {
    it("should get menu by branch", async () => {
        const branches = await request(app).get("/api/branches");
        const branchId = branches.body.branches[0]._id;

        const res = await request(app).get(`/api/menu/branch/${branchId}`);
        expect(res.statusCode).toBe(200);
    });
});
