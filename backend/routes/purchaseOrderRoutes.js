const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
    generatePO,
    signPO,
    getPOByRequest,
    downloadPO
} = require("../controllers/purchaseOrderController");

const router = express.Router();

router.post("/generate/:id", protect, generatePO);
router.post("/:id/sign", protect, signPO);
router.get("/request/:id", protect, getPOByRequest);
// router.get("/:id/download", protect, downloadPO);
router.get("/:id/download", downloadPO)

module.exports = router;
