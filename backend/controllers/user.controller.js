const userService = require("../services/user.service");

exports.getMyProfile = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            user: req.user,
        });
    } catch (err) {
        next(err);
    }
};

exports.updateMyProfile = async (req, res, next) => {
    try {
        const user = await userService.updateProfile(req.user._id, req.body);
        res.status(200).json({ success: true, user });
    } catch (err) {
        next(err);
    }
};

exports.changePassword = async (req, res, next) => {
    try {
        await userService.changePassword(req.user._id, req.body);
        res.status(200).json({
            success: true,
            message: "Password updated successfully",
        });
    } catch (err) {
        next(err);
    }
};

exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json({ success: true, users });
    } catch (err) {
        next(err);
    }
};

exports.getUserById = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        res.status(200).json({ success: true, user });
    } catch (err) {
        next(err);
    }
};

exports.updateUserRole = async (req, res, next) => {
    try {
        const user = await userService.updateUserRole(
            req.params.id,
            req.body.role
        );
        res.status(200).json({ success: true, user });
    } catch (err) {
        next(err);
    }
};

exports.updateUserStatus = async (req, res, next) => {
    try {
        const user = await userService.updateUserStatus(
            req.params.id,
            req.body.isActive
        );
        res.status(200).json({ success: true, user });
    } catch (err) {
        next(err);
    }
};
