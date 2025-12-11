const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

        title: { type: String, required: true },
        message: { type: String, required: true },

        entity_type: { type: String },   // VendorRequest, PurchaseOrder etc
        entity_id: { type: String },     // request_id / po_id

        is_read: { type: Boolean, default: false }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
