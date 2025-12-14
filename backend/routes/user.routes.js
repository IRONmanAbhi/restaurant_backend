const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Logged-in user routes
 */
router.get("/me", auth, userController.getMyProfile);
router.patch("/me", auth, userController.updateMyProfile);
router.patch("/me/password", auth, userController.changePassword);

/**
 * Admin-only user management
 */
router.get("/", auth, role("admin"), userController.getAllUsers);
router.get("/:id", auth, role("admin"), userController.getUserById);
router.patch("/:id/role", auth, role("admin"), userController.updateUserRole);
router.patch("/:id/status", auth, role("admin"), userController.updateUserStatus);

module.exports = router;
