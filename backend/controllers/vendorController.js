// const Vendor = require("../models/Vendor");
// const { logEvent } = require("./auditController");


// exports.registerVendor = async (req, res) => {
//     try {
//         const { name, contact_person, email, phone, address, category } = req.body;

//         if (!name || !contact_person || !email || !phone || !address || !category) {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         const files = req.files || [];
//         const filePaths = files.map(f => `/uploads/vendors/${f.filename}`);

//         const vendor = await Vendor.create({
//             name,
//             contact_person,
//             email,
//             phone,
//             address,
//             category,
//             documents: filePaths,
//             created_by: req.user._id
//         });

//         await logEvent(
//             req.user,
//             "Vendor Created",
//             "Vendor",
//             vendor._id,
//             `Vendor '${name}' registered`
//         );

//         return res.status(200).json({ success: true, vendor_id: vendor._id });

//     } catch (error) {
//         res.status(500).json({
//             message: "Error registering vendor",
//             error: error.message
//         });
//     }
// };

// exports.listVendors = async (req, res) => {
//     try {
//         const vendors = await Vendor.find().sort({ createdAt: -1 });
//         res.status(200).json(vendors);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching vendors", error: error.message });
//     }
// };

// exports.getVendorById = async (req, res) => {
//     try {
//         const vendor = await Vendor.findById(req.params.id);
//         await logEvent(
//             req.user,
//             "Viewed Vendor",
//             "Vendor",
//             vendor._id,
//             `Viewed vendor details`
//         );

//         res.status(200).json(vendor);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching vendor", error: error.message });
//     }
// };


const Vendor = require("../models/Vendor");
const { logEvent } = require("./auditController");
const path = require("path");

const {
    getAccessToken,
    createVendorInBC,
    createDocumentAttachmentRecord,
    uploadAttachmentContent
} = require("../services/bcService");


// REGISTER VENDOR + SYNC WITH BUSINESS CENTRAL

exports.registerVendor = async (req, res) => {
    try {
        const { name, contact_person, email, phone, address, category } = req.body;

        // Validate required fields
        if (!name || !contact_person || !email || !phone || !address || !category) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Uploaded Files
        const files = req.files || [];
        const filePaths = files.map((f) => `/uploads/vendors/${f.filename}`);

        // 1️⃣ CREATE VENDOR IN MONGO
        const vendor = await Vendor.create({
            name,
            contact_person,
            email,
            phone,
            address,
            category,
            documents: filePaths,
            created_by: req.user._id
        });

        // 2️⃣ BUSINESS CENTRAL: AUTH TOKEN
        const token = await getAccessToken();

        // 3️⃣ CREATE VENDOR IN BUSINESS CENTRAL
        const bcVendorPayload = {
            displayName: name,
            phoneNumber: phone,
            email: email,
            addressLine1: address
        };


        const bcVendor = await createVendorInBC(token, bcVendorPayload);

        // Save BC Vendor GUID into MongoDB
        vendor.bc_vendor_id = bcVendor.id;
        await vendor.save();

        // 4️⃣ UPLOAD ATTACHMENTS TO BUSINESS CENTRAL
        for (const filePath of filePaths) {
            const absolutePath = path.join(__dirname, "..", filePath);
            const fileName = path.basename(filePath);

            // Create attachment metadata
            const attachMeta = await createDocumentAttachmentRecord(
                token,
                fileName,
                bcVendor.id,
                "Vendor"
            );

            // Upload binary file
            await uploadAttachmentContent(
                token,
                attachMeta.id,
                absolutePath,
                attachMeta["@odata.etag"]
            );
        }

        // 5️⃣ AUDIT LOG
        await logEvent(
            req.user,
            "Vendor Created",
            "Vendor",
            vendor._id,
            `Vendor '${name}' created and synced to Business Central`
        );

        return res.status(200).json({
            success: true,
            vendor_id: vendor._id,
            bc_vendor_id: bcVendor.id,
            message: "Vendor created & synced to Business Central"
        });

    } catch (error) {
        console.error("❌ Vendor Registration Error:", error.response?.data || error.message);

        return res.status(500).json({
            message: "Error registering vendor",
            error: error.message
        });
    }
};

// ===================================================================
// GET ALL VENDORS
// ===================================================================
exports.listVendors = async (req, res) => {
    try {
        const vendors = await Vendor.find().sort({ createdAt: -1 });
        res.status(200).json(vendors);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching vendors",
            error: error.message
        });
    }
};

// GET SINGLE VENDOR

exports.getVendorById = async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);

        if (!vendor) {
            return res.status(404).json({ message: "Vendor not found" });
        }

        await logEvent(
            req.user,
            "Viewed Vendor",
            "Vendor",
            vendor._id,
            `Viewed vendor details`
        );

        res.status(200).json(vendor);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching vendor",
            error: error.message
        });
    }
};


exports.deleteVendor = async (req, res) => {
    try {
        const vendor = await Vendor.findByIdAndDelete(req.params.id);

        if (!vendor) {
            return res.status(404).json({ message: "Vendor not found" });
        }

        res.status(200).json({ message: "Vendor deleted" });
    } catch (err) {
        console.error("Delete Vendor Error:", err);
        res.status(500).json({ message: "Server error", error: err });
    }
};

