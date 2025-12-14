const express = require("express");
const router = express.Router();

const orderController = require("../controllers/order.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Customer
 */
router.post("/", auth, role("customer"), orderController.createOrder);
router.get("/me", auth, role("customer"), orderController.getMyOrders);
router.get("/:id", auth, orderController.getOrderById);
router.patch(
    "/:id/cancel",
    auth,
    role("customer"),
    orderController.cancelOrder
);

/**
 * Manager / Admin
 */
router.get(
    "/branch/:branchId",
    auth,
    role("manager", "admin"),
    orderController.getOrdersByBranch
);

router.patch(
    "/:id/status",
    auth,
    role("manager", "admin"),
    orderController.updateOrderStatus
);

module.exports = router;
