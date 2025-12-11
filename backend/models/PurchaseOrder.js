const mongoose = require("mongoose");

const purchaseOrderSchema = new mongoose.Schema(
    {
        request_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "VendorRequest",
            required: true
        },
        po_number: {
            type: String,
            required: true,
            unique: true
        },
        pdf_path: {
            type: String,
            required: true
        },
        created_by: String,
        created_by_id: String,
        signed: {
            type: Boolean,
            default: false
        },
        signed_by: String,
        signed_at: Date
    },
    { timestamps: true }
);

module.exports = mongoose.model("PurchaseOrder", purchaseOrderSchema);


// const purchaseOrderSchema = new mongoose.Schema(
//     {
//         request_id: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "VendorRequest",
//             required: true
//         },
//         po_number: {
//             type: String,
//             required: true,
//             unique: true
//         },
//         pdf_path: {
//             type: String,
//             required: true
//         },
//         created_by: String,
//         created_by_id: String,
//         signed: {
//             type: Boolean,
//             default: false
//         },
//         signed_by: String,
//         signed_at: Date
//     },
//     { timestamps: true }
// );
