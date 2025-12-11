const Notification = require("../models/Notification");

// ------------------------------------------------------
// INTERNAL FUNCTION — Called by backend (not API call)
// ------------------------------------------------------
exports.createNotification = async (userId, title, message) => {
    try {
        const notif = await Notification.create({
            user_id: userId,
            title,
            message,
        });
        return notif;
    } catch (err) {
        console.error("Create Notification Error:", err);
    }
};

// ------------------------------------------------------
// GET notifications for logged-in user
// ------------------------------------------------------
exports.getNotifications = async (req, res) => {
    try {
        const userId = req.user._id;

        const notifications = await Notification.find({ user_id: userId })
            .sort({ createdAt: -1 })
            .limit(30);

        res.json({
            success: true,
            notifications,
        });
    } catch (err) {
        console.error("Get Notifications Error:", err);
        res.status(500).json({ message: "Server error" });
    }
};

// ------------------------------------------------------
// MARK notification as read
// ------------------------------------------------------
exports.markAsRead = async (req, res) => {
    try {
        const notifId = req.params.id;
        const userId = req.user._id;

        const notif = await Notification.findOne({
            _id: notifId,
            user_id: userId,
        });

        if (!notif) {
            return res.status(404).json({ message: "Notification not found" });
        }

        notif.read = true;
        await notif.save();

        res.json({ success: true, message: "Marked as read" });
    } catch (err) {
        console.error("Mark Read Error:", err);
        res.status(500).json({ message: "Server error" });
    }
};
