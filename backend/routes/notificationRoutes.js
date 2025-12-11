const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getNotifications, markAsRead, createNotification } = require("../controllers/notificationController");

router.get("/list", protect, getNotifications);
router.post("/create", protect, createNotification)
router.put("/:id/read", protect, markAsRead);

module.exports = router;
