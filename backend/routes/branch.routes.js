const express = require("express");
const router = express.Router();

const branchController = require("../controllers/branch.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Public routes (customers)
 */
router.get("/", branchController.getAllBranches);
router.get("/:id", branchController.getBranchById);

/**
 * Admin routes
 */
router.post("/", auth, role("admin"), branchController.createBranch);
router.patch("/:id", auth, role("admin"), branchController.updateBranch);
router.delete("/:id", auth, role("admin"), branchController.deleteBranch);

/**
 * Admin / Manager routes
 */
router.get(
    "/:id/analytics",
    auth,
    role("admin", "manager"),
    branchController.getBranchAnalytics
);

module.exports = router;
