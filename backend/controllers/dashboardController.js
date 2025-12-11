const VendorRequest = require("../models/VendorRequest");

exports.getDashboardStats = async (req, res) => {
    try {
        const user = req.user;

        // ✅ Initiator Dashboard
        if (user.role === "Initiator") {
            const total = await VendorRequest.countDocuments({ initiator_id: user._id });
            const pending = await VendorRequest.countDocuments({ initiator_id: user._id, status: "Pending" });
            const approved = await VendorRequest.countDocuments({ initiator_id: user._id, status: "Approved" });
            const rejected = await VendorRequest.countDocuments({ initiator_id: user._id, status: "Rejected" });

            return res.json({
                role: "Initiator",
                total_requests: total,
                pending,
                approved,
                rejected
            });
        }

        // ✅ Approver Dashboard (L1, L2, Director)
        const pending_approvals = await VendorRequest.countDocuments({
            status: "Pending",
            current_level: user.role
        });

        const approved = await VendorRequest.countDocuments({
            [`approved_by.${user.role}`]: user._id   // if stored like approved_by.L1 = userID
        });

        const rejected = await VendorRequest.countDocuments({
            [`rejected_by.${user.role}`]: user._id
        });

        const active_queries = await VendorRequest.countDocuments({
            status: "Query",
            current_level: user.role
        });

        res.json({
            role: user.role,
            pending_approvals,
            approved,
            rejected,
            active_queries
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to load stats", error: err.message });
    }
};
