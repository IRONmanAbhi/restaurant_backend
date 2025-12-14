const express = require("express");
const router = express.Router();

const menuController = require("../controllers/menu.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Public (customers)
 */
router.get("/branch/:branchId", menuController.getMenuByBranch);
router.get("/:id", menuController.getMenuItemById);

/**
 * Manager / Admin
 */
router.post(
    "/branch/:branchId",
    auth,
    role("manager", "admin"),
    menuController.createMenuItem
);

router.patch(
    "/:id",
    auth,
    role("manager", "admin"),
    menuController.updateMenuItem
);

router.delete(
    "/:id",
    auth,
    role("manager", "admin"),
    menuController.deleteMenuItem
);

router.patch(
    "/:id/availability",
    auth,
    role("manager", "admin"),
    menuController.toggleAvailability
);

module.exports = router;
