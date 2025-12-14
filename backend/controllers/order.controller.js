const orderService = require("../services/order.service");

exports.createOrder = async (req, res, next) => {
    try {
        const order = await orderService.createOrder(req.user, req.body);
        res.status(201).json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getOrdersByCustomer(req.user._id);
        res.status(200).json({ success: true, orders });
    } catch (err) {
        next(err);
    }
};

exports.getOrderById = async (req, res, next) => {
    try {
        const order = await orderService.getOrderById(
            req.params.id,
            req.user
        );
        res.status(200).json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

exports.cancelOrder = async (req, res, next) => {
    try {
        const order = await orderService.cancelOrder(
            req.params.id,
            req.user
        );
        res.status(200).json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

exports.getOrdersByBranch = async (req, res, next) => {
    try {
        const orders = await orderService.getOrdersByBranch(
            req.params.branchId,
            req.user
        );
        res.status(200).json({ success: true, orders });
    } catch (err) {
        next(err);
    }
};

exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await orderService.updateOrderStatus(
            req.params.id,
            req.user,
            req.body.status
        );
        res.status(200).json({ success: true, order });
    } catch (err) {
        next(err);
    }
};
