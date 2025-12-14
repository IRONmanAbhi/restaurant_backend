const express = require("express");
const router = express.Router();

const analyticsController = require("../controllers/analytics.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Admin analytics
 */
router.get(
    "/admin/overview",
    auth,
    role("admin"),
    analyticsController.getAdminOverview
);

router.get(
    "/admin/sales",
    auth,
    role("admin"),
    analyticsController.getAdminSales
);

/**
 * Branch analytics (Manager / Admin)
 */
router.get(
    "/branch/:branchId",
    auth,
    role("manager", "admin"),
    analyticsController.getBranchAnalytics
);

module.exports = router;
