const MenuItem = require("../models/MenuItem");
const Branch = require("../models/Branch");

/**
 * Customers
 */
exports.getMenuByBranch = async (branchId) => {
    return MenuItem.find({
        branch: branchId,
        isAvailable: true,
    });
};

exports.getMenuItemById = async (id) => {
    const item = await MenuItem.findById(id);
    if (!item) throw new Error("Menu item not found");
    return item;
};

/**
 * Manager/Admin
 */
exports.createMenuItem = async (branchId, user, data) => {
    await assertBranchAccess(branchId, user);

    return MenuItem.create({
        ...data,
        branch: branchId,
    });
};

exports.updateMenuItem = async (itemId, user, data) => {
    const item = await MenuItem.findById(itemId);
    if (!item) throw new Error("Menu item not found");

    await assertBranchAccess(item.branch, user);

    Object.assign(item, data);
    return item.save();
};

exports.deleteMenuItem = async (itemId, user) => {
    const item = await MenuItem.findById(itemId);
    if (!item) throw new Error("Menu item not found");

    await assertBranchAccess(item.branch, user);

    await item.deleteOne();
};

exports.toggleAvailability = async (itemId, user, isAvailable) => {
    const item = await MenuItem.findById(itemId);
    if (!item) throw new Error("Menu item not found");

    await assertBranchAccess(item.branch, user);

    item.isAvailable = isAvailable;
    return item.save();
};

/**
 * Authorization helper
 */
async function assertBranchAccess(branchId, user) {
    if (user.role === "admin") return;

    if (user.role === "manager") {
        if (!user.branch || user.branch.toString() !== branchId.toString()) {
            throw new Error("Forbidden: Branch access denied");
        }
        return;
    }

    throw new Error("Forbidden");
}
