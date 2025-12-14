const express = require("express");
const router = express.Router();

const offerController = require("../controllers/offer.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Public (customers)
 * - Global offers
 * - Branch-specific offers
 */
router.get("/", offerController.getAllActiveOffers);
router.get("/branch/:branchId", offerController.getOffersByBranch);

/**
 * Admin (global offers)
 */
router.post("/", auth, role("admin"), offerController.createGlobalOffer);

/**
 * Manager (branch offers)
 */
router.post(
    "/branch/:branchId",
    auth,
    role("manager", "admin"),
    offerController.createBranchOffer
);

/**
 * Admin / Manager
 */
router.patch(
    "/:id",
    auth,
    role("manager", "admin"),
    offerController.updateOffer
);

router.patch(
    "/:id/status",
    auth,
    role("manager", "admin"),
    offerController.toggleOfferStatus
);

router.delete(
    "/:id",
    auth,
    role("manager", "admin"),
    offerController.deleteOffer
);

module.exports = router;
