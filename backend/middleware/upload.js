// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// const requestFolder = path.join(__dirname, "../uploads/requests");
// if (!fs.existsSync(requestFolder)) fs.mkdirSync(requestFolder, { recursive: true });

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => cb(null, requestFolder),
//     filename: (req, file, cb) =>
//         cb(null, `${Date.now()}_${file.originalname}`)
// });

// const uploadRequests = multer({ storage });

// module.exports = uploadRequests;


// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// const requestFolder = path.join(__dirname, "../uploads/requests");
// if (!fs.existsSync(requestFolder)) fs.mkdirSync(requestFolder, { recursive: true });

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => cb(null, requestFolder),
//     filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`)
// });

// // FIX: allow ANY field, ANY number of files, avoid Unexpected Field
// const uploadRequests = multer({
//     storage,
//     limits: {
//         fieldSize: 25 * 1024 * 1024 // allow big JSON strings
//     }
// }).any();

// module.exports = uploadRequests;

// middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ensure uploads/requests exists
const uploadDir = path.join(__dirname, "..", "uploads", "requests");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const unique = Date.now() + "_" + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});

// create multer instance
const uploadRequests = multer({ storage });

module.exports = uploadRequests;
