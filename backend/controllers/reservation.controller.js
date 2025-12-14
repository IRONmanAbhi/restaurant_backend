const reservationService = require("../services/reservation.service");

exports.createReservation = async (req, res, next) => {
    try {
        const reservation = await reservationService.createReservation(
            req.user,
            req.body
        );
        res.status(201).json({ success: true, reservation });
    } catch (err) {
        next(err);
    }
};

exports.getMyReservations = async (req, res, next) => {
    try {
        const reservations = await reservationService.getReservationsByCustomer(
            req.user._id
        );
        res.status(200).json({ success: true, reservations });
    } catch (err) {
        next(err);
    }
};

exports.cancelReservation = async (req, res, next) => {
    try {
        const reservation = await reservationService.cancelReservation(
            req.params.id,
            req.user
        );
        res.status(200).json({ success: true, reservation });
    } catch (err) {
        next(err);
    }
};

exports.getReservationsByBranch = async (req, res, next) => {
    try {
        const reservations =
            await reservationService.getReservationsByBranch(
                req.params.branchId,
                req.user
            );

        res.status(200).json({ success: true, reservations });
    } catch (err) {
        next(err);
    }
};

exports.updateReservationStatus = async (req, res, next) => {
    try {
        const reservation =
            await reservationService.updateReservationStatus(
                req.params.id,
                req.user,
                req.body.status
            );

        res.status(200).json({ success: true, reservation });
    } catch (err) {
        next(err);
    }
};
