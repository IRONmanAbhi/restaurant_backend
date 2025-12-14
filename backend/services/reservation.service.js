const Reservation = require("../models/Reservation");

/**
 * Customer
 */
exports.createReservation = async (user, data) => {
    return Reservation.create({
        customer: user._id,
        branch: data.branch,
        reservationDate: data.reservationDate,
        numberOfGuests: data.numberOfGuests,
        status: "pending",
    });
};

exports.getReservationsByCustomer = async (customerId) => {
    return Reservation.find({ customer: customerId })
        .populate("branch")
        .sort({ reservationDate: -1 });
};

exports.cancelReservation = async (reservationId, user) => {
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) throw new Error("Reservation not found");

    if (reservation.customer.toString() !== user._id.toString()) {
        throw new Error("Forbidden");
    }

    if (reservation.status === "cancelled") {
        throw new Error("Reservation already cancelled");
    }

    reservation.status = "cancelled";
    return reservation.save();
};

/**
 * Manager / Admin
 */
exports.getReservationsByBranch = async (branchId, user) => {
    assertBranchAccess(branchId, user);

    return Reservation.find({ branch: branchId })
        .populate("customer", "name email")
        .sort({ reservationDate: -1 });
};

exports.updateReservationStatus = async (reservationId, user, status) => {
    const allowed = ["confirmed", "cancelled"];

    if (!allowed.includes(status)) {
        throw new Error("Invalid reservation status");
    }

    const reservation = await Reservation.findById(reservationId);
    if (!reservation) throw new Error("Reservation not found");

    assertBranchAccess(reservation.branch, user);

    reservation.status = status;
    return reservation.save();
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
