const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        contact_person: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        category: { type: String, required: true },
        documents: [String], // array of file paths
        created_by: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        status: { type: String, default: "Active" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Vendor", VendorSchema);
