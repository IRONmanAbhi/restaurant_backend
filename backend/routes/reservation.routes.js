const express = require("express");
const router = express.Router();

const reservationController = require("../controllers/reservation.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * Customer
 */
router.post("/", auth, role("customer"), reservationController.createReservation);
router.get("/me", auth, role("customer"), reservationController.getMyReservations);
router.patch(
    "/:id/cancel",
    auth,
    role("customer"),
    reservationController.cancelReservation
);

/**
 * Manager / Admin
 */
router.get(
    "/branch/:branchId",
    auth,
    role("manager", "admin"),
    reservationController.getReservationsByBranch
);

router.patch(
    "/:id/status",
    auth,
    role("manager", "admin"),
    reservationController.updateReservationStatus
);

module.exports = router;
