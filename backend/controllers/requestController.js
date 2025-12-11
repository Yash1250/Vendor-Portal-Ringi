
// const VendorRequest = require("../models/VendorRequest");
// const Vendor = require("../models/Vendor");
// const User = require("../models/User");

// const { logEvent } = require("./auditController");
// const { createNotification } = require("./notificationController");
// const path = require("path");


// // ----------------------------------------------------
// // CREATE REQUEST (Initiator only)
// // ----------------------------------------------------
// // exports.createVendorRequest = async (req, res) => {
// //     try {
// //         const { vendor_id, title, description, amount } = req.body;

// //         if (req.user.role !== "Initiator") {
// //             return res.status(403).json({ message: "Only Initiators can create requests" });
// //         }

// //         const vendor = await Vendor.findById(vendor_id);
// //         if (!vendor) return res.status(404).json({ message: "Vendor not found" });

// //         let filePaths = [];
// //         if (req.files && req.files.length > 0) {
// //             // filePaths = req.files.map((file) => file.path);
// //             filePaths = req.files.map((file) =>
// //                 `/uploads/requests/${path.basename(file.path)}`
// //             );

// //         }

// //         const request = await VendorRequest.create({
// //             vendor_id,
// //             vendor_name: vendor.name,
// //             title,
// //             description,
// //             amount,
// //             attachments: filePaths,
// //             initiator_id: req.user._id,
// //             initiator_name: req.user.fullName,
// //             status: "Pending",
// //             current_level: "L1"
// //         });

// //         // 🔥 Audit Log
// //         await logEvent(
// //             req.user,
// //             "Request Created",
// //             "VendorRequest",
// //             request._id,
// //             `New request '${title}' created`
// //         );

// //         // 🔔 Notify L1
// //         const L1 = await User.findOne({ role: "L1" });
// //         if (L1) {
// //             await createNotification(
// //                 L1._id,
// //                 "New Request Pending",
// //                 `A new request '${title}' is awaiting your approval`
// //             );
// //         }

// //         res.status(201).json({ success: true, request_id: request._id });

// //     } catch (error) {
// //         res.status(500).json({ message: "Error creating request", error: error.message });
// //     }
// // };

// function generateSelectionRequestId() {
//     return Math.floor(100000000000 + Math.random() * 900000000000);
// }

// exports.createVendorRequest = async (req, res) => {
//     try {
//         console.log("\n===== Incoming Create Request =====");

//         const {
//             vendor_id,
//             title,
//             description,
//             amount,

//             // New request form fields
//             approval_justification,
//             initiation_date,
//             business_unit,
//             plants,
//             concerned_dept,
//             initiator_dept,
//             approval_category,
//             payback_period_month,
//             document_enclosed_summary,

//             vendor_summary: vendorSummaryRaw
//         } = req.body;

//         // SECURITY CHECK
//         if (req.user.role !== "Initiator") {
//             return res.status(403).json({ message: "Only Initiators can create requests" });
//         }

//         // Vendor autofill only if vendor_id present
//         let vendor = null;
//         if (vendor_id) {
//             vendor = await Vendor.findById(vendor_id);
//             if (!vendor) return res.status(404).json({ message: "Vendor not found" });
//         }

//         /* --------------------------------------------------------
//            HANDLE ALL FILES
//         --------------------------------------------------------- */
//         let filePaths = [];

//         if (req.files && req.files.length > 0) {
//             req.files.forEach((file) => {
//                 const publicPath = `/uploads/requests/${path.basename(file.path)}`;
//                 filePaths.push({
//                     fieldname: file.fieldname,
//                     path: publicPath
//                 });
//             });
//         }

//         console.log("Uploaded Files:", filePaths);

//         /* --------------------------------------------------------
//            MAP GENERAL ATTACHMENTS ("files")
//         --------------------------------------------------------- */
//         const generalAttachments = filePaths
//             .filter(f => f.fieldname === "files")
//             .map(f => f.path);

//         /* --------------------------------------------------------
//            PARSE vendor_summary JSON
//         --------------------------------------------------------- */
//         const vendorSummaryInput = vendorSummaryRaw ? JSON.parse(vendorSummaryRaw) : [];

//         console.log("Parsed Vendor Summary:", vendorSummaryInput);

//         /* --------------------------------------------------------
//            MAP vendor_summary with vendor quotation files
//         --------------------------------------------------------- */
//         const vendorSummary = vendorSummaryInput.map((v, idx) => {
//             const quotaField = `quotation_vendor_${idx}`;
//             const quotaFile = filePaths.find(f => f.fieldname === quotaField);

//             return {
//                 vendor_id: v.vendor_id || null,
//                 vendor_name: v.vendor_name,
//                 vendor_sap_code: v.vendor_sap_code,
//                 vendor_type: v.vendor_type,
//                 email: v.email,
//                 address: v.address,
//                 city: v.city,
//                 region: v.region,
//                 country: v.country,

//                 sob_percentage: v.sob_percentage ? Number(v.sob_percentage) : null,
//                 preferred_vendor: v.preferred_vendor === true || v.preferred_vendor === "true",

//                 initial_cost: v.initial_cost ? Number(v.initial_cost) : null,
//                 final_supplier_cost: v.final_supplier_cost ? Number(v.final_supplier_cost) : null,
//                 reason_for_selection: v.reason_for_selection || "",

//                 quotation_doc: quotaFile ? quotaFile.path : null
//             };
//         });

//         console.log("Processed Vendor Summary + File Mapping:", vendorSummary);

//         /* --------------------------------------------------------
//            CREATE REQUEST IN DB
//         --------------------------------------------------------- */
//         const request = await VendorRequest.create({
//             vendor_id,
//             vendor_name: vendor ? vendor.name : null,
//             title,
//             description,
//             amount: amount ? Number(amount) : null,

//             // Top-level attachments
//             attachments: generalAttachments,

//             // New fields
//             selection_request_id: generateSelectionRequestId(),
//             approval_justification,
//             initiation_date: initiation_date ? new Date(initiation_date) : new Date(),

//             business_unit,
//             plants: plants ? (Array.isArray(plants) ? plants : plants.split(",").map(p => p.trim())) : [],
//             concerned_dept,
//             initiator_dept,
//             approval_category,
//             payback_period_month: payback_period_month ? Number(payback_period_month) : null,
//             document_enclosed_summary,

//             vendor_summary: vendorSummary,

//             // Initiator info
//             initiator_id: req.user._id,
//             initiator_name: req.user.fullName,

//             status: "Pending",
//             current_level: "L1"
//         });

//         /* --------------------------------------------------------
//            AUDIT LOG + NOTIFICATION
//         --------------------------------------------------------- */
//         await logEvent(
//             req.user,
//             "Request Created",
//             "VendorRequest",
//             request._id,
//             `New request '${title}' created`
//         );

//         const L1 = await User.findOne({ role: "L1" });
//         if (L1) {
//             await createNotification(
//                 L1._id,
//                 "New Request Pending",
//                 `A new request '${title}' is awaiting your approval`
//             );
//         }

//         console.log("Request Created Successfully:", request._id);

//         res.status(201).json({
//             success: true,
//             message: "Request created successfully",
//             request_id: request._id
//         });

//     } catch (error) {
//         console.error("🔥 Create Request Error:", error);
//         res.status(500).json({
//             message: "Error creating request",
//             error: error.message
//         });
//     }
// };

// // ----------------------------------------------------
// // LIST REQUESTS
// // ----------------------------------------------------
// exports.listVendorRequests = async (req, res) => {
//     try {
//         let query = {};

//         if (req.user.role === "Initiator") {
//             query = { initiator_id: req.user._id };
//         } else {
//             query = {
//                 current_level: req.user.role,
//                 status: "Pending"
//             };
//         }

//         const requests = await VendorRequest.find(query).sort({ createdAt: -1 });

//         res.status(200).json(requests);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching requests", error: error.message });
//     }
// };

// // ----------------------------------------------------
// // GET REQUEST DETAILS
// // ----------------------------------------------------
// exports.getVendorRequest = async (req, res) => {
//     try {
//         const request = await VendorRequest.findById(req.params.id);
//         if (!request) return res.status(404).json({ message: "Request not found" });

//         res.status(200).json(request);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching request", error: error.message });
//     }
// };

// // ----------------------------------------------------
// // APPROVE REQUEST
// // ----------------------------------------------------
// exports.approveVendorRequest = async (req, res) => {
//     try {
//         const requestId = req.params.id;
//         const { comment } = req.body;
//         const user = req.user;

//         const request = await VendorRequest.findById(requestId);
//         if (!request) return res.status(404).json({ message: "Request not found" });

//         if (!["L1", "L2", "Director"].includes(user.role)) {
//             return res.status(403).json({ message: "Not authorized" });
//         }

//         if (request.current_level !== user.role) {
//             return res.status(400).json({ message: "Request not at your approval level" });
//         }

//         let updateData = { updatedAt: new Date() };

//         // ---- L1 approves → goes to L2 ----
//         if (user.role === "L1") {
//             updateData.l1_status = "Approved";
//             updateData.l1_comment = comment;
//             updateData.l1_by = user.fullName;
//             updateData.current_level = "L2";

//             const L2 = await User.findOne({ role: "L2" });
//             if (L2) {
//                 await createNotification(
//                     L2._id,
//                     "Approval Required",
//                     `Request '${request.title}' approved by L1 and is awaiting your approval`
//                 );
//             }
//         }

//         // ---- L2 approves → goes to Director ----
//         else if (user.role === "L2") {
//             updateData.l2_status = "Approved";
//             updateData.l2_comment = comment;
//             updateData.l2_by = user.fullName;
//             updateData.current_level = "Director";

//             const director = await User.findOne({ role: "Director" });
//             if (director) {
//                 await createNotification(
//                     director._id,
//                     "Director Approval Needed",
//                     `Request '${request.title}' requires your approval`
//                 );
//             }
//         }

//         // ---- Director approves → Completed ----
//         else if (user.role === "Director") {
//             updateData.director_status = "Approved";
//             updateData.director_comment = comment;
//             updateData.director_by = user.fullName;
//             updateData.current_level = "Completed";
//             updateData.status = "Approved";

//             // Notify Initiator
//             await createNotification(
//                 request.initiator_id,
//                 "Request Approved",
//                 `Your request '${request.title}' has been approved by the Director`
//             );
//         }

//         await VendorRequest.findByIdAndUpdate(requestId, updateData);

//         // 🔥 Audit Log
//         await logEvent(
//             user,
//             `${user.role} Approved`,
//             "VendorRequest",
//             requestId,
//             `Comment: ${comment || "No comment"}`
//         );

//         res.status(200).json({ success: true, message: "Request approved" });

//     } catch (error) {
//         res.status(500).json({ message: "Error approving request", error: error.message });
//     }
// };

// // ----------------------------------------------------
// // REJECT REQUEST
// // ----------------------------------------------------
// exports.rejectVendorRequest = async (req, res) => {
//     try {
//         const requestId = req.params.id;
//         const { comment } = req.body;
//         const user = req.user;

//         const request = await VendorRequest.findById(requestId);
//         if (!request) return res.status(404).json({ message: "Request not found" });

//         if (!["L1", "L2", "Director"].includes(user.role)) {
//             return res.status(403).json({ message: "Not authorized" });
//         }

//         if (request.current_level !== user.role) {
//             return res.status(400).json({ message: "Request not at your approval level" });
//         }

//         let updateData = {
//             status: "Rejected",
//             updatedAt: new Date()
//         };

//         if (user.role === "L1") {
//             updateData.l1_status = "Rejected";
//             updateData.l1_comment = comment;
//             updateData.l1_by = user.fullName;
//         } else if (user.role === "L2") {
//             updateData.l2_status = "Rejected";
//             updateData.l2_comment = comment;
//             updateData.l2_by = user.fullName;
//         } else {
//             updateData.director_status = "Rejected";
//             updateData.director_comment = comment;
//             updateData.director_by = user.fullName;
//         }

//         await VendorRequest.findByIdAndUpdate(requestId, updateData);

//         // 🔔 Notify Initiator
//         await createNotification(
//             request.initiator_id,
//             "Request Rejected",
//             `Your request '${request.title}' was rejected by ${user.role}`
//         );

//         // Audit log
//         await logEvent(
//             user,
//             `${user.role} Rejected`,
//             "VendorRequest",
//             requestId,
//             `Comment: ${comment || "No comment"}`
//         );

//         res.status(200).json({ success: true, message: "Request rejected" });

//     } catch (error) {
//         res.status(500).json({ message: "Error rejecting request", error: error.message });
//     }
// };

// // ----------------------------------------------------
// // RAISE QUERY
// // ----------------------------------------------------
// exports.raiseQuery = async (req, res) => {
//     try {
//         const requestId = req.params.id;
//         const { query_text } = req.body;
//         const user = req.user;

//         const request = await VendorRequest.findById(requestId);
//         if (!request) return res.status(404).json({ message: "Request not found" });

//         if (!["L1", "L2", "Director"].includes(user.role)) {
//             return res.status(403).json({ message: "Not authorized" });
//         }

//         if (request.current_level !== user.role) {
//             return res.status(400).json({ message: "Request not at your approval level" });
//         }

//         await VendorRequest.findByIdAndUpdate(requestId, {
//             status: "Query",
//             query_raised_by: user.role,
//             query_text,
//             query_response: null,
//             updatedAt: new Date()
//         });

//         // 🔔 Notify Initiator
//         await createNotification(
//             request.initiator_id,
//             "Query Raised",
//             `A query was raised for '${request.title}'. Please respond.`
//         );

//         await logEvent(
//             user,
//             `${user.role} Raised Query`,
//             "VendorRequest",
//             requestId,
//             `Query: ${query_text}`
//         );

//         res.status(200).json({ success: true, message: "Query raised" });

//     } catch (error) {
//         res.status(500).json({ message: "Error raising query", error: error.message });
//     }
// };

// // ----------------------------------------------------
// // RESPOND TO QUERY
// // ----------------------------------------------------
// exports.respondToQuery = async (req, res) => {
//     try {
//         const requestId = req.params.id;
//         const { response_text } = req.body;
//         const user = req.user;

//         const request = await VendorRequest.findById(requestId);
//         if (!request) return res.status(404).json({ message: "Request not found" });

//         if (user.role !== "Initiator" || request.initiator_id.toString() !== user._id.toString()) {
//             return res.status(403).json({ message: "Not authorized" });
//         }

//         if (request.status !== "Query") {
//             return res.status(400).json({ message: "No active query on this request" });
//         }

//         await VendorRequest.findByIdAndUpdate(requestId, {
//             query_response: response_text,
//             status: "Pending",
//             updatedAt: new Date()
//         });

//         // Determine next approver
//         const nextRole = request.query_raised_by; // L1 / L2 / Director
//         const nextUser = await User.findOne({ role: nextRole });

//         if (nextUser) {
//             await createNotification(
//                 nextUser._id,
//                 "Query Response Submitted",
//                 `Initiator responded to your query on '${request.title}'`
//             );
//         }

//         await logEvent(
//             user,
//             "Query Responded",
//             "VendorRequest",
//             requestId,
//             `Response: ${response_text}`
//         );

//         res.status(200).json({ success: true, message: "Response submitted" });

//     } catch (error) {
//         res.status(500).json({ message: "Error responding to query", error: error.message });
//     }
// };




// controllers/requestController.js
const VendorRequest = require("../models/VendorRequest");
const Vendor = require("../models/Vendor");
const User = require("../models/User");

const { logEvent } = require("./auditController");
const { createNotification } = require("./notificationController");
const path = require("path");

function generateSelectionRequestId() {
    return Math.floor(100000000000 + Math.random() * 900000000000);
}

// -----------------------------
// CREATE REQUEST (Initiator only)
// -----------------------------
exports.createVendorRequest = async (req, res) => {
    try {
        console.log("\n===== Incoming Create Request =====");

        const {
            vendor_id,
            title,
            description,
            amount,

            // New request form fields
            approval_justification,
            initiation_date,
            business_unit,
plants,
            concerned_dept,
            initiator_dept,
            approval_category,
            payback_period_month,
            document_enclosed_summary,
            overall_purpose_of_application,
            overall_usage_of_equipment,
            overall_user_of_equipment,
            overall_equipment_category,


            vendor_summary: vendorSummaryRaw
        } = req.body;

        const fixedPlants = typeof plants === "string" ? JSON.parse(plants) : plants;

        if (req.user.role !== "Initiator") {
            return res.status(403).json({ message: "Only Initiators can create requests" });
        }

        let vendor = null;
        if (vendor_id) {
            vendor = await Vendor.findById(vendor_id);
            if (!vendor) return res.status(404).json({ message: "Vendor not found" });
        }

        // Handle files
        let filePaths = [];
        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                const publicPath = `/uploads/requests/${path.basename(file.path)}`;
                filePaths.push({
                    fieldname: file.fieldname,
                    path: publicPath
                });
            });
        }

        const generalAttachments = filePaths
            .filter(f => f.fieldname === "files")
            .map(f => f.path);

        const vendorSummaryInput = vendorSummaryRaw ? JSON.parse(vendorSummaryRaw) : [];

        const vendorSummary = vendorSummaryInput.map((v, idx) => {
            const quotaField = `quotation_vendor_${idx}`;
            const quotaFile = filePaths.find(f => f.fieldname === quotaField);

            return {
                vendor_id: v.vendor_id || null,
                vendor_name: v.vendor_name,
                vendor_sap_code: v.vendor_sap_code,
                vendor_type: v.vendor_type,
                email: v.email,
                address: v.address,
                city: v.city,
                region: v.region,
                country: v.country,

                sob_percentage: v.sob_percentage ? Number(v.sob_percentage) : null,
                preferred_vendor: v.preferred_vendor === true || v.preferred_vendor === "true",

                initial_cost: v.initial_cost ? Number(v.initial_cost) : null,
                final_supplier_cost: v.final_supplier_cost ? Number(v.final_supplier_cost) : null,
                reason_for_selection: v.reason_for_selection || "",

                quotation_doc: quotaFile ? quotaFile.path : null
            };
        });

        // const request = await VendorRequest.create({
        //     vendor_id,
        //     vendor_name: vendor ? vendor.name : null,
        //     title,
        //     description,
        //     amount: amount ? Number(amount) : null,
        //     attachments: generalAttachments,

        //     selection_request_id: generateSelectionRequestId(),
        //     approval_justification,
        //     initiation_date: initiation_date ? new Date(initiation_date) : new Date(),

        //     business_unit,
        //     plants: plants ? (Array.isArray(plants) ? plants : (typeof plants === "string" ? JSON.parse(plants) : [])) : [],
        //     concerned_dept,
        //     initiator_dept,
        //     approval_category,
        //     payback_period_month: payback_period_month ? Number(payback_period_month) : null,
        //     document_enclosed_summary,

        //     vendor_summary: vendorSummary,

        //     initiator_id: req.user._id,
        //     initiator_name: req.user.fullName,

        //     status: "Pending",
        //     current_level: "L1"
        // });


        const request = await VendorRequest.create({
            vendor_id,
            vendor_name: vendor ? vendor.name : null,
            title,
            description,
            amount: amount ? Number(amount) : null,
            attachments: generalAttachments,

            selection_request_id: generateSelectionRequestId(),
            approval_justification,
            initiation_date: initiation_date ? new Date(initiation_date) : new Date(),

            business_unit,
    plants: fixedPlants,
            concerned_dept,
            initiator_dept,
            approval_category,
            payback_period_month,
            document_enclosed_summary,

            // ⭐ MISSING EARLIER (ADD NOW)
            overall_purpose_of_application,
            overall_usage_of_equipment,
            overall_user_of_equipment,
            overall_equipment_category,

            vendor_summary: vendorSummary,

            initiator_id: req.user._id,
            initiator_name: req.user.fullName,

            status: "Pending",
            current_level: "L1"
        });


        await logEvent(
            req.user,
            "Request Created",
            "VendorRequest",
            request._id,
            `New request '${request.selection_request_id}' created`
        );

        const L1 = await User.findOne({ role: "L1" });
        if (L1) {
            await createNotification(
                L1._id,
                "New Request Pending",
                `A new request '${request.selection_request_id}' is awaiting your approval`
            );
        }

        console.log("Request Created Successfully:", request._id);

        res.status(201).json({
            success: true,
            message: "Request created successfully",
            request_id: request._id
        });

    } catch (error) {
        console.error("🔥 Create Request Error:", error);
        res.status(500).json({
            message: "Error creating request",
            error: error.message
        });
    }
};


// -----------------------------
// UPDATE REQUEST (Initiator only) - Option 1: FULL REPLACE (fixed to preserve quotation_doc)
exports.updateVendorRequest = async (req, res) => {
    try {
        console.log("\n===== Incoming Update Request =====");
        const requestId = req.params.id;

        const existing = await VendorRequest.findById(requestId);
        if (!existing) return res.status(404).json({ message: "Request not found" });

        // Only initiator can update; don't allow editing after Director approval/Approved/Rejected
        if (req.user.role !== "Initiator" || existing.initiator_id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to edit this request" });
        }

        if (existing.status === "Approved" || existing.status === "Rejected") {
            return res.status(400).json({ message: "Cannot modify a request that is Approved or Rejected" });
        }

        // parse body fields (same as create)
        const {
            vendor_id,
            title,
            description,
            amount,

            approval_justification,
            initiation_date,
            business_unit,
            plants,
            concerned_dept,
            initiator_dept,
            approval_category,
            payback_period_month,
            document_enclosed_summary,
            overall_purpose_of_application,
            overall_usage_of_equipment,
            overall_user_of_equipment,
            overall_equipment_category,


            vendor_summary: vendorSummaryRaw
        } = req.body;

        // handle files similar to create
        let filePaths = [];
        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                const publicPath = `/uploads/requests/${path.basename(file.path)}`;
                filePaths.push({
                    fieldname: file.fieldname,
                    path: publicPath
                });
            });
        }

        const generalAttachments = filePaths
            .filter(f => f.fieldname === "files")
            .map(f => f.path);

        const vendorSummaryInput = vendorSummaryRaw ? JSON.parse(vendorSummaryRaw) : [];

        // Build a quick map of existing vendors by their _id so we can preserve quotation_doc and _id
        const existingVendorMap = {};
        (existing.vendor_summary || []).forEach((v) => {
            if (v && v._id) {
                existingVendorMap[v._id.toString()] = v;
            }
        });

        // Build vendorSummary carefully: prefer uploaded file > existing path > null
        const vendorSummary = vendorSummaryInput.map((v, idx) => {
            const quotaField = `quotation_vendor_${idx}`;
            const quotaFile = filePaths.find(f => f.fieldname === quotaField);

            // find existing vendor by incoming _id (if present)
            const incomingId = v._id ? String(v._id) : null;
            const existingVendor = incomingId ? existingVendorMap[incomingId] : null;

            // choose quotation path:
            // 1) if a file for this vendor index was uploaded in this request, use that
            // 2) else if incoming vendor has _id and existingVendor.quotation_doc exists, reuse it
            // 3) else null
            const quotationPath = quotaFile ? quotaFile.path : (existingVendor && existingVendor.quotation_doc ? existingVendor.quotation_doc : null);

            // preserve _id for existing vendors so the DB keeps subdocument ids
            const out = {
                vendor_id: v.vendor_id || (existingVendor ? existingVendor.vendor_id : null),
                vendor_name: v.vendor_name || (existingVendor ? existingVendor.vendor_name : null),
                vendor_sap_code: v.vendor_sap_code || (existingVendor ? existingVendor.vendor_sap_code : null),
                vendor_type: v.vendor_type || (existingVendor ? existingVendor.vendor_type : null),
                email: v.email || (existingVendor ? existingVendor.email : null),
                address: v.address || (existingVendor ? existingVendor.address : null),
                city: v.city || (existingVendor ? existingVendor.city : null),
                region: v.region || (existingVendor ? existingVendor.region : null),
                country: v.country || (existingVendor ? existingVendor.country : null),

                sob_percentage: v.sob_percentage ? Number(v.sob_percentage) : (existingVendor && existingVendor.sob_percentage ? Number(existingVendor.sob_percentage) : null),
                preferred_vendor: v.preferred_vendor === true || v.preferred_vendor === "true" ? true : !!(existingVendor && existingVendor.preferred_vendor),

                initial_cost: v.initial_cost ? Number(v.initial_cost) : (existingVendor && existingVendor.initial_cost ? Number(existingVendor.initial_cost) : null),
                final_supplier_cost: v.final_supplier_cost ? Number(v.final_supplier_cost) : (existingVendor && existingVendor.final_supplier_cost ? Number(existingVendor.final_supplier_cost) : null),
                reason_for_selection: v.reason_for_selection || (existingVendor ? existingVendor.reason_for_selection : ""),

                quotation_doc: quotationPath
            };

            // if this vendor existed before, preserve its _id to avoid creating duplicates and to keep DB stable
            if (incomingId) {
                out._id = incomingId;
            } else if (existingVendor == null && v._id) {
                // defensive: if incoming v._id exists but didn't match map (string/obj type mismatch)
                out._id = v._id;
            }

            return out;
        });

        // Build update object (full replace but with preserved quotation_doc and _ids)
        const updateDoc = {
            vendor_id: vendor_id || null,
            vendor_name: vendor_id ? (await Vendor.findById(vendor_id)).name : (existing.vendor_name || null),
            title: title || existing.title,
            description: description || existing.description,
            amount: amount ? Number(amount) : existing.amount,

            // Replace top-level attachments completely (Option 1) only if new attachments are provided
            attachments: generalAttachments.length > 0 ? generalAttachments : existing.attachments || [],

            // keep existing selection_request_id
            selection_request_id: existing.selection_request_id,
            approval_justification: approval_justification || existing.approval_justification,
            initiation_date: initiation_date ? new Date(initiation_date) : existing.initiation_date,

            business_unit: business_unit || existing.business_unit,
            plants: plants ? (Array.isArray(plants) ? plants : (typeof plants === "string" ? JSON.parse(plants) : [])) : existing.plants,
            concerned_dept: concerned_dept || existing.concerned_dept,
            initiator_dept: initiator_dept || existing.initiator_dept,
            approval_category: approval_category || existing.approval_category,
            payback_period_month: payback_period_month ? Number(payback_period_month) : existing.payback_period_month,
            document_enclosed_summary: document_enclosed_summary || existing.document_enclosed_summary,
            overall_purpose_of_application: overall_purpose_of_application || existing.overall_purpose_of_application,
            overall_usage_of_equipment: overall_usage_of_equipment || existing.overall_usage_of_equipment,
            overall_user_of_equipment: overall_user_of_equipment || existing.overall_user_of_equipment,
            overall_equipment_category: overall_equipment_category || existing.overall_equipment_category,


            // Replace vendor summary completely but we preserved each vendor's quotation_doc/_id above
            vendor_summary: vendorSummary.length > 0 ? vendorSummary : existing.vendor_summary,

            // keep initiator info unchanged
            initiator_id: existing.initiator_id,
            initiator_name: existing.initiator_name,

            // Keep flow/status unchanged on update
            status: existing.status,
            current_level: existing.current_level
        };

        const updated = await VendorRequest.findByIdAndUpdate(requestId, updateDoc, { new: true });

        await logEvent(
            req.user,
            "Request Updated",
            "VendorRequest",
            requestId,
            `Request updated by initiator`
        );

        res.status(200).json({ success: true, message: "Request updated", request: updated });

    } catch (error) {
        console.error("🔥 Update Request Error:", error);
        res.status(500).json({ message: "Error updating request", error: error.message });
    }
};

// -----------------------------
// LIST, GET, APPROVE, REJECT, QUERY, RESPOND
// (unchanged from your prior implementation)
// -----------------------------
exports.listVendorRequests = async (req, res) => {
    try {
        let query = {};

        if (req.user.role === "Initiator") {
            query = { initiator_id: req.user._id };
        } else {
            query = {
                current_level: req.user.role,
                status: "Pending"
            };
        }

        const requests = await VendorRequest.find(query).sort({ createdAt: -1 });

        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ message: "Error fetching requests", error: error.message });
    }
};

exports.getVendorRequest = async (req, res) => {
    try {
        const request = await VendorRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: "Request not found" });

        res.status(200).json(request);
    } catch (error) {
        res.status(500).json({ message: "Error fetching request", error: error.message });
    }
};

exports.approveVendorRequest = async (req, res) => {
    try {
        const requestId = req.params.id;
        const { comment } = req.body;
        const user = req.user;

        const request = await VendorRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        if (!["L1", "L2", "Director"].includes(user.role)) {
            return res.status(403).json({ message: "Not authorized" });
        }

        if (request.current_level !== user.role) {
            return res.status(400).json({ message: "Request not at your approval level" });
        }

        let updateData = { updatedAt: new Date() };

        if (user.role === "L1") {
            updateData.l1_status = "Approved";
            updateData.l1_comment = comment;
            updateData.l1_by = user.fullName;
            updateData.current_level = "L2";

            const L2 = await User.findOne({ role: "L2" });
            if (L2) {
                await createNotification(
                    L2._id,
                    "Approval Required",
                    `Request '${request.selection_request_id}' approved by L1 and is awaiting your approval`
                );
            }
        } else if (user.role === "L2") {
            updateData.l2_status = "Approved";
            updateData.l2_comment = comment;
            updateData.l2_by = user.fullName;
            updateData.current_level = "Director";

            const director = await User.findOne({ role: "Director" });
            if (director) {
                await createNotification(
                    director._id,
                    "Director Approval Needed",
                    `Request '${request.selection_request_id}' requires your approval`
                );
            }
        } else if (user.role === "Director") {
            updateData.director_status = "Approved";
            updateData.director_comment = comment;
            updateData.director_by = user.fullName;
            updateData.current_level = "Completed";
            updateData.status = "Approved";

            await createNotification(
                request.initiator_id,
                "Request Approved",
                `Your request '${request.selection_request_id}' has been approved by the Director`
            );
        }

        await VendorRequest.findByIdAndUpdate(requestId, updateData);

        await logEvent(
            user,
            `${user.role} Approved`,
            "VendorRequest",
            requestId,
            `Comment: ${comment || "No comment"}`
        );

        res.status(200).json({ success: true, message: "Request approved" });

    } catch (error) {
        res.status(500).json({ message: "Error approving request", error: error.message });
    }
};

exports.rejectVendorRequest = async (req, res) => {
    try {
        const requestId = req.params.id;
        const { comment } = req.body;
        const user = req.user;

        const request = await VendorRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        if (!["L1", "L2", "Director"].includes(user.role)) {
            return res.status(403).json({ message: "Not authorized" });
        }

        if (request.current_level !== user.role) {
            return res.status(400).json({ message: "Request not at your approval level" });
        }

        let updateData = {
            status: "Rejected",
            updatedAt: new Date()
        };

        if (user.role === "L1") {
            updateData.l1_status = "Rejected";
            updateData.l1_comment = comment;
            updateData.l1_by = user.fullName;
        } else if (user.role === "L2") {
            updateData.l2_status = "Rejected";
            updateData.l2_comment = comment;
            updateData.l2_by = user.fullName;
        } else {
            updateData.director_status = "Rejected";
            updateData.director_comment = comment;
            updateData.director_by = user.fullName;
        }

        await VendorRequest.findByIdAndUpdate(requestId, updateData);

        await createNotification(
            request.initiator_id,
            "Request Rejected",
            `Your request '${request.selection_request_id}' was rejected by ${user.role}`
        );

        await logEvent(
            user,
            `${user.role} Rejected`,
            "VendorRequest",
            requestId,
            `Comment: ${comment || "No comment"}`
        );

        res.status(200).json({ success: true, message: "Request rejected" });

    } catch (error) {
        res.status(500).json({ message: "Error rejecting request", error: error.message });
    }
};

exports.raiseQuery = async (req, res) => {
    try {
        const requestId = req.params.id;
        const { query_text } = req.body;
        const user = req.user;

        const request = await VendorRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        if (!["L1", "L2", "Director"].includes(user.role)) {
            return res.status(403).json({ message: "Not authorized" });
        }

        if (request.current_level !== user.role) {
            return res.status(400).json({ message: "Request not at your approval level" });
        }

        await VendorRequest.findByIdAndUpdate(requestId, {
            status: "Query",
            query_raised_by: user.role,
            query_text,
            query_response: null,
            updatedAt: new Date()
        });

        await createNotification(
            request.initiator_id,
            "Query Raised",
            `A query was raised for '${request.selection_request_id}'. Please respond.`
        );

        await logEvent(
            user,
            `${user.role} Raised Query`,
            "VendorRequest",
            requestId,
            `Query: ${query_text}`
        );

        res.status(200).json({ success: true, message: "Query raised" });

    } catch (error) {
        res.status(500).json({ message: "Error raising query", error: error.message });
    }
};

exports.respondToQuery = async (req, res) => {
    try {
        const requestId = req.params.id;
        const { response_text } = req.body;
        const user = req.user;

        const request = await VendorRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        if (user.role !== "Initiator" || request.initiator_id.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        if (request.status !== "Query") {
            return res.status(400).json({ message: "No active query on this request" });
        }

        await VendorRequest.findByIdAndUpdate(requestId, {
            query_response: response_text,
            status: "Pending",
            updatedAt: new Date()
        });

        const nextRole = request.query_raised_by;
        const nextUser = await User.findOne({ role: nextRole });

        if (nextUser) {
            await createNotification(
                nextUser._id,
                "Query Response Submitted",
                `Initiator responded to your query on '${request.selection_request_id}'`
            );
        }

        await logEvent(
            user,
            "Query Responded",
            "VendorRequest",
            requestId,
            `Response: ${response_text}`
        );

        res.status(200).json({ success: true, message: "Response submitted" });

    } catch (error) {
        res.status(500).json({ message: "Error responding to query", error: error.message });
    }
};
