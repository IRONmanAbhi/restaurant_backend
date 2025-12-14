const branchService = require("../services/branch.service");

exports.getAllBranches = async (req, res, next) => {
    try {
        const branches = await branchService.getAllBranches();
        res.status(200).json({ success: true, branches });
    } catch (err) {
        next(err);
    }
};

exports.getBranchById = async (req, res, next) => {
    try {
        const branch = await branchService.getBranchById(req.params.id);
        res.status(200).json({ success: true, branch });
    } catch (err) {
        next(err);
    }
};

exports.createBranch = async (req, res, next) => {
    try {
        const branch = await branchService.createBranch(req.body);
        res.status(201).json({ success: true, branch });
    } catch (err) {
        next(err);
    }
};

exports.updateBranch = async (req, res, next) => {
    try {
        const branch = await branchService.updateBranch(
            req.params.id,
            req.body
        );
        res.status(200).json({ success: true, branch });
    } catch (err) {
        next(err);
    }
};

exports.deleteBranch = async (req, res, next) => {
    try {
        await branchService.deleteBranch(req.params.id);
        res.status(200).json({
            success: true,
            message: "Branch deactivated successfully",
        });
    } catch (err) {
        next(err);
    }
};

exports.getBranchAnalytics = async (req, res, next) => {
    try {
        const data = await branchService.getBranchAnalytics(req.params.id);
        res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
};
