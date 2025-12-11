const multer = require("multer");
const path = require("path");
const fs = require("fs");

const vendorFolder = path.join(__dirname, "../uploads/vendors");

// Create folder if not exists
if (!fs.existsSync(vendorFolder)) {
    fs.mkdirSync(vendorFolder, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, vendorFolder),
    filename: (req, file, cb) =>
        cb(null, `${Date.now()}_${file.originalname}`)
});

const uploadVendors = multer({ storage });
// router.post(
//     "/register",
//     protect,
//     uploadRequests.array("documents", 10),  // allow up to 10 files
//     registerVendor
// );


module.exports = uploadVendors;
