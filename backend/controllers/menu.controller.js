const menuService = require("../services/menu.service");

exports.getMenuByBranch = async (req, res, next) => {
    try {
        const items = await menuService.getMenuByBranch(req.params.branchId);
        res.status(200).json({ success: true, items });
    } catch (err) {
        next(err);
    }
};

exports.getMenuItemById = async (req, res, next) => {
    try {
        const item = await menuService.getMenuItemById(req.params.id);
        res.status(200).json({ success: true, item });
    } catch (err) {
        next(err);
    }
};

exports.createMenuItem = async (req, res, next) => {
    try {
        const item = await menuService.createMenuItem(
            req.params.branchId,
            req.user,
            req.body
        );
        res.status(201).json({ success: true, item });
    } catch (err) {
        next(err);
    }
};

exports.updateMenuItem = async (req, res, next) => {
    try {
        const item = await menuService.updateMenuItem(
            req.params.id,
            req.user,
            req.body
        );
        res.status(200).json({ success: true, item });
    } catch (err) {
        next(err);
    }
};

exports.deleteMenuItem = async (req, res, next) => {
    try {
        await menuService.deleteMenuItem(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Menu item deleted",
        });
    } catch (err) {
        next(err);
    }
};

exports.toggleAvailability = async (req, res, next) => {
    try {
        const item = await menuService.toggleAvailability(
            req.params.id,
            req.user,
            req.body.isAvailable
        );
        res.status(200).json({ success: true, item });
    } catch (err) {
        next(err);
    }
};
