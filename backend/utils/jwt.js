const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = "7d";

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET not defined in env");
}

exports.signToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};

exports.verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
};
