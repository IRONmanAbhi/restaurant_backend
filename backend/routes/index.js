const express = require("express");
const router = express.Router();

/**
 * Auth & User
 */
router.use("/auth", require("./auth.routes"));
router.use("/users", require("./user.routes"));

/**
 * Core business entities
 */
router.use("/branches", require("./branch.routes"));
router.use("/menu", require("./menu.routes"));
router.use("/offers", require("./offer.routes"));
router.use("/orders", require("./order.routes"));
router.use("/reservations", require("./reservation.routes"));

/**
 * Analytics & Reports
 */
router.use("/analytics", require("./analytics.routes"));

/**
 * Health check (optional but recommended)
 */
router.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "restaurant-backend",
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
