const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");

/**
 * Customer creates order
 */
exports.createOrder = async (user, { branch, items }) => {
    if (!items || !items.length) {
        throw new Error("Order must contain items");
    }

    let totalAmount = 0;
    const processedItems = [];

    for (const i of items) {
        const menuItem = await MenuItem.findById(i.menuItem);
        if (!menuItem || !menuItem.isAvailable) {
            throw new Error("Invalid or unavailable menu item");
        }

        totalAmount += menuItem.price * i.quantity;

        processedItems.push({
            menuItem: menuItem._id,
            quantity: i.quantity,
            price: menuItem.price,
        });
    }

    return Order.create({
        customer: user._id,
        branch,
        items: processedItems,
        totalAmount,
        status: "pending",
        paymentStatus: "pending",
    });
};

/**
 * Customer
 */
exports.getOrdersByCustomer = async (customerId) => {
    return Order.find({ customer: customerId })
        .populate("items.menuItem")
        .sort({ createdAt: -1 });
};

exports.getOrderById = async (orderId, user) => {
    const order = await Order.findById(orderId).populate("items.menuItem");
    if (!order) throw new Error("Order not found");

    if (
        user.role === "customer" &&
        order.customer.toString() !== user._id.toString()
    ) {
        throw new Error("Forbidden");
    }

    if (
        user.role === "manager" &&
        order.branch.toString() !== user.branch.toString()
    ) {
        throw new Error("Forbidden");
    }

    return order;
};

exports.cancelOrder = async (orderId, user) => {
    const order = await Order.findById(orderId);
    if (!order) throw new Error("Order not found");

    if (order.customer.toString() !== user._id.toString()) {
        throw new Error("Forbidden");
    }

    if (order.status !== "pending") {
        throw new Error("Order cannot be cancelled");
    }

    order.status = "cancelled";
    return order.save();
};

/**
 * Manager / Admin
 */
exports.getOrdersByBranch = async (branchId, user) => {
    assertBranchAccess(branchId, user);

    return Order.find({ branch: branchId })
        .populate("items.menuItem")
        .sort({ createdAt: -1 });
};

exports.updateOrderStatus = async (orderId, user, newStatus) => {
    const allowedTransitions = {
        pending: ["preparing", "cancelled"],
        preparing: ["ready"],
        ready: ["completed"],
    };

    const order = await Order.findById(orderId);
    if (!order) throw new Error("Order not found");

    assertBranchAccess(order.branch, user);

    const validNext = allowedTransitions[order.status] || [];
    if (!validNext.includes(newStatus)) {
        throw new Error(
            `Invalid status transition from ${order.status} to ${newStatus}`
        );
    }

    order.status = newStatus;
    return order.save();
};

/**
 * Authorization helper
 */
function assertBranchAccess(branchId, user) {
    if (user.role === "admin") return;

    if (
        user.role === "manager" &&
        user.branch &&
        user.branch.toString() === branchId.toString()
    ) {
        return;
    }

    throw new Error("Forbidden: Branch access denied");
}
