
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const uploadVendors = require("../middleware/vendorUpload");

const {
    registerVendor,
    listVendors,
    getVendorById,
    deleteVendor
} = require("../controllers/vendorController");

router.post("/register", protect, uploadVendors.array("documents", 10), registerVendor);
router.get("/list", protect, listVendors);
router.get("/:id", protect, getVendorById);
router.delete("/:id", protect, deleteVendor);


module.exports = router;


