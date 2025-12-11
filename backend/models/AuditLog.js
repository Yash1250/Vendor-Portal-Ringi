const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        user_name: String,
        action: String,
        entity_type: String,
        entity_id: String,
        description: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);
