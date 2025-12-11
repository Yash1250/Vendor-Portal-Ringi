const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const uploadRequests = require("../middleware/upload");

const {
    createVendorRequest,
    listVendorRequests,
    getVendorRequest,
    approveVendorRequest,
    rejectVendorRequest,
    raiseQuery,
    respondToQuery,
    updateVendorRequest
} = require("../controllers/requestController");

// create
router.post("/create", protect, uploadRequests.any(), createVendorRequest);

// list & details
router.get("/list", protect, listVendorRequests);
router.get("/:id", protect, getVendorRequest);

// update (full-replace)
router.put("/:id", protect, uploadRequests.any(), updateVendorRequest);

// actions
router.post("/:id/approve", protect, approveVendorRequest);
router.post("/:id/reject", protect, rejectVendorRequest);
router.post("/:id/query", protect, raiseQuery);
router.post("/:id/respond-query", protect, respondToQuery);

module.exports = router;
