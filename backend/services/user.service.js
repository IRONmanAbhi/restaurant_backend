const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.updateProfile = async (userId, data) => {
    const allowedFields = ["name", "email"];
    const updateData = {};

    allowedFields.forEach((field) => {
        if (data[field]) updateData[field] = data[field];
    });

    const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
        runValidators: true,
    });

    if (!user) throw new Error("User not found");
    return user;
};

exports.changePassword = async (userId, { oldPassword, newPassword }) => {
    const user = await User.findById(userId).select("+password");
    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) throw new Error("Old password is incorrect");

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
};

exports.getAllUsers = async () => {
    return User.find().select("-password");
};

exports.getUserById = async (id) => {
    const user = await User.findById(id).select("-password");
    if (!user) throw new Error("User not found");
    return user;
};

exports.updateUserRole = async (id, role) => {
    if (!["customer", "manager", "admin"].includes(role)) {
        throw new Error("Invalid role");
    }

    const user = await User.findByIdAndUpdate(
        id,
        { role },
        { new: true }
    ).select("-password");

    if (!user) throw new Error("User not found");
    return user;
};

exports.updateUserStatus = async (id, isActive) => {
    const user = await User.findByIdAndUpdate(
        id,
        { isActive },
        { new: true }
    ).select("-password");

    if (!user) throw new Error("User not found");
    return user;
};
