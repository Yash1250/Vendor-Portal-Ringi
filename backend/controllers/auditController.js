const AuditLog = require("../models/AuditLog");

// Log an event
const logEvent = async (user, action, entity_type, entity_id, description = "") => {
    await AuditLog.create({
        user_id: user._id,
        user_name: user.fullName,
        action,
        entity_type,
        entity_id,
        description,
    });
};

// Get all logs
const getAllLogs = async (req, res) => {
    try {
        const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
        res.json({ logs });
    } catch (err) {
        console.error("Error fetching logs:", err);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { logEvent, getAllLogs };
