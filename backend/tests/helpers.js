const request = require("supertest");
const app = require("../app"); // export app from app.js

exports.login = async (email, password) => {
    const res = await request(app)
        .post("/api/auth/login")
        .send({ email, password });

    return res.headers["set-cookie"];
};
