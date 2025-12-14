const Order = require("../models/Order");
const Reservation = require("../models/Reservation");

/**
 * Admin – Global overview
 */
exports.getAdminOverview = async () => {
    const [orders, reservations] = await Promise.all([
        Order.countDocuments(),
        Reservation.countDocuments(),
    ]);

    return {
        totalOrders: orders,
        totalReservations: reservations,
    };
};

/**
 * Admin – Sales metrics
 */
exports.getAdminSales = async () => {
    const sales = await Order.aggregate([
        { $match: { status: "completed" } },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: "$totalAmount" },
                totalOrders: { $sum: 1 },
            },
        },
    ]);

    return sales[0] || { totalRevenue: 0, totalOrders: 0 };
};

/**
 * Branch – Manager / Admin
 */
exports.getBranchAnalytics = async (branchId, user) => {
    assertBranchAccess(branchId, user);

    const [orders, revenue, reservations] = await Promise.all([
        Order.countDocuments({ branch: branchId }),
        Order.aggregate([
            { $match: { branch: branchId, status: "completed" } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" },
                },
            },
        ]),
        Reservation.countDocuments({ branch: branchId }),
    ]);

    return {
        totalOrders: orders,
        totalRevenue: revenue[0]?.totalRevenue || 0,
        totalReservations: reservations,
    };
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
