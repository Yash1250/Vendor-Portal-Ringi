


// const mongoose = require("mongoose");

// const VendorRequestSchema = new mongoose.Schema({
//     id: { type: String, default: () => new mongoose.Types.ObjectId() },

//     vendor_id: String,
//     vendor_name: String,
//     title: String,
//     description: String,
//     amount: Number,
//     attachments: [String],

//  initiator_id: String,
//     initiator_name: String,

//     // Status & Flow
//     status: { type: String, default: "Pending" },
//     current_level: { type: String, default: "L1" },

//     // L1
//     l1_status: String,
//     l1_comment: String,
//     l1_by: String,
//     l1_at: Date,

//     // L2
//     l2_status: String,
//     l2_comment: String,
//     l2_by: String,
//     l2_at: Date,

//     // Director
//     director_status: String,
//     director_comment: String,
//     director_by: String,
//     director_at: Date,

//     // Query Handling
//     query_raised_by: String,
//     query_text: String,
//     query_response: String
// }, { timestamps: true });

// module.exports = mongoose.model("VendorRequest", VendorRequestSchema);


const mongoose = require("mongoose");

const VendorSummarySchema = new mongoose.Schema({
    vendor_id: { type: String },
    vendor_name: String,
    vendor_sap_code: String,
    vendor_type: String,
    email: String,
    address: String,
    city: String,
    region: String,
    country: String,
    sob_percentage: Number,
    preferred_vendor: Boolean,
    initial_cost: Number,
    final_supplier_cost: Number,
    reason_for_selection: String,
    quotation_doc: String
});

const VendorRequestSchema = new mongoose.Schema(
    {
        id: { type: String, default: () => new mongoose.Types.ObjectId() },

        vendor_id: String,
        vendor_name: String,
        title: String,
        description: String,
        amount: Number,
        attachments: [String],

        // NEW FIELDS ↓↓↓
        selection_request_id: Number,
        approval_justification: String,
        initiation_date: Date,

        business_unit: String,
        plants: [String],
        concerned_dept: String,
        initiator_dept: String,
        approval_category: String,
        payback_period_month: Number,
        document_enclosed_summary: String,

        overall_purpose_of_application: String,
        overall_usage_of_equipment: String,
        overall_user_of_equipment: String,
        overall_equipment_category: String,


        vendor_summary: [VendorSummarySchema],

        // Initiator
        initiator_id: String,
        initiator_name: String,

        // Flow
        status: { type: String, default: "Pending" },
        current_level: { type: String, default: "L1" },

        // L1
        l1_status: String,
        l1_comment: String,
        l1_by: String,
        l1_at: Date,

        // L2
        l2_status: String,
        l2_comment: String,
        l2_by: String,
        l2_at: Date,

        // Director
        director_status: String,
        director_comment: String,
        director_by: String,
        director_at: Date,

        // Query Handling
        query_raised_by: String,
        query_text: String,
        query_response: String
    },
    { timestamps: true }
);

module.exports = mongoose.model("VendorRequest", VendorRequestSchema);
