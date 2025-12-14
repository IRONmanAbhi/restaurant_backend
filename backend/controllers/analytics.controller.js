const analyticsService = require("../services/analytics.service");

exports.getAdminOverview = async (req, res, next) => {
    try {
        const data = await analyticsService.getAdminOverview();
        res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
};

exports.getAdminSales = async (req, res, next) => {
    try {
        const data = await analyticsService.getAdminSales();
        res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
};

exports.getBranchAnalytics = async (req, res, next) => {
    try {
        const data = await analyticsService.getBranchAnalytics(
            req.params.branchId,
            req.user
        );
        res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
};
