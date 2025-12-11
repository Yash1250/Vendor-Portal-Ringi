const express = require("express");
const { getAllLogs } = require("../controllers/auditController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/list", protect, getAllLogs);

module.exports = router;
