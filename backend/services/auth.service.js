const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { signToken } = require("../utils/jwt");

exports.register = async ({ name, email, password, role }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
    });

    return sanitizeUser(user);
};

exports.login = async ({ email, password }) => {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    const token = signToken({ id: user._id, role: user.role });

    return {
        user: sanitizeUser(user),
        token,
    };
};

/**
 * Remove sensitive fields
 */
function sanitizeUser(user) {
    const obj = user.toObject();
    delete obj.password;
    return obj;
}
