const Branch = require("../models/Branch");
const Order = require("../models/Order");
const Reservation = require("../models/Reservation");

exports.getAllBranches = async () => {
    return Branch.find({ isActive: true });
};

exports.getBranchById = async (id) => {
    const branch = await Branch.findById(id);
    if (!branch || !branch.isActive) {
        throw new Error("Branch not found");
    }
    return branch;
};

exports.createBranch = async (data) => {
    return Branch.create(data);
};

exports.updateBranch = async (id, data) => {
    const branch = await Branch.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    });

    if (!branch) throw new Error("Branch not found");
    return branch;
};

/**
 * Soft delete
 */
exports.deleteBranch = async (id) => {
    const branch = await Branch.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
    );

    if (!branch) throw new Error("Branch not found");
};

/**
 * Simple analytics (can be expanded)
 */
exports.getBranchAnalytics = async (branchId) => {
    const [ordersCount, reservationsCount] = await Promise.all([
        Order.countDocuments({ branch: branchId }),
        Reservation.countDocuments({ branch: branchId }),
    ]);

    return {
        totalOrders: ordersCount,
        totalReservations: reservationsCount,
    };
};
