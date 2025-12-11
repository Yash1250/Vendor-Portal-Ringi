const Notification = require("../models/Notification");

exports.sendNotification = async (userId, title, message, entityType, entityId) => {
    try {
        await Notification.create({
            user_id: userId,
            title,
            message,
            entity_type: entityType,
            entity_id: entityId,
        });
    } catch (err) {
        console.error("❌ Error sending notification:", err);
    }
};
