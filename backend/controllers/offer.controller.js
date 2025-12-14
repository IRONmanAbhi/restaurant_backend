const offerService = require("../services/offer.service");

exports.getAllActiveOffers = async (req, res, next) => {
    try {
        const offers = await offerService.getAllActiveOffers();
        res.status(200).json({ success: true, offers });
    } catch (err) {
        next(err);
    }
};

exports.getOffersByBranch = async (req, res, next) => {
    try {
        const offers = await offerService.getOffersByBranch(req.params.branchId);
        res.status(200).json({ success: true, offers });
    } catch (err) {
        next(err);
    }
};

exports.createGlobalOffer = async (req, res, next) => {
    try {
        const offer = await offerService.createGlobalOffer(req.body);
        res.status(201).json({ success: true, offer });
    } catch (err) {
        next(err);
    }
};

exports.createBranchOffer = async (req, res, next) => {
    try {
        const offer = await offerService.createBranchOffer(
            req.params.branchId,
            req.user,
            req.body
        );
        res.status(201).json({ success: true, offer });
    } catch (err) {
        next(err);
    }
};

exports.updateOffer = async (req, res, next) => {
    try {
        const offer = await offerService.updateOffer(
            req.params.id,
            req.user,
            req.body
        );
        res.status(200).json({ success: true, offer });
    } catch (err) {
        next(err);
    }
};

exports.toggleOfferStatus = async (req, res, next) => {
    try {
        const offer = await offerService.toggleOfferStatus(
            req.params.id,
            req.user,
            req.body.isActive
        );
        res.status(200).json({ success: true, offer });
    } catch (err) {
        next(err);
    }
};

exports.deleteOffer = async (req, res, next) => {
    try {
        await offerService.deleteOffer(req.params.id, req.user);
        res.status(200).json({
            success: true,
            message: "Offer deleted successfully",
        });
    } catch (err) {
        next(err);
    }
};
