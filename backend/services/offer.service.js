const Offer = require("../models/Offer");

/**
 * Customers
 */
exports.getAllActiveOffers = async () => {
    const now = new Date();

    return Offer.find({
        isActive: true,
        $or: [
            { validFrom: null, validTill: null },
            { validFrom: { $lte: now }, validTill: { $gte: now } },
        ],
    });
};

exports.getOffersByBranch = async (branchId) => {
    const now = new Date();

    return Offer.find({
        isActive: true,
        branch: branchId,
        $or: [
            { validFrom: null, validTill: null },
            { validFrom: { $lte: now }, validTill: { $gte: now } },
        ],
    });
};

/**
 * Admin
 */
exports.createGlobalOffer = async (data) => {
    return Offer.create({
        ...data,
        branch: null,
    });
};

/**
 * Manager / Admin
 */
exports.createBranchOffer = async (branchId, user, data) => {
    assertBranchAccess(branchId, user);

    return Offer.create({
        ...data,
        branch: branchId,
    });
};

exports.updateOffer = async (offerId, user, data) => {
    const offer = await Offer.findById(offerId);
    if (!offer) throw new Error("Offer not found");

    assertOfferAccess(offer, user);

    Object.assign(offer, data);
    return offer.save();
};

exports.toggleOfferStatus = async (offerId, user, isActive) => {
    const offer = await Offer.findById(offerId);
    if (!offer) throw new Error("Offer not found");

    assertOfferAccess(offer, user);

    offer.isActive = isActive;
    return offer.save();
};

exports.deleteOffer = async (offerId, user) => {
    const offer = await Offer.findById(offerId);
    if (!offer) throw new Error("Offer not found");

    assertOfferAccess(offer, user);

    await offer.deleteOne();
};

/**
 * Authorization helpers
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

function assertOfferAccess(offer, user) {
    if (user.role === "admin") return;

    if (
        user.role === "manager" &&
        offer.branch &&
        user.branch &&
        offer.branch.toString() === user.branch.toString()
    ) {
        return;
    }

    throw new Error("Forbidden: Offer access denied");
}
