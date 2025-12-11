// server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const connectDB = require('./config/db');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const requestRoutes = require('./routes/requestRoutes');
const dashboardRoutes = require("./routes/dashboardRoutes");
const poRoutes = require("./routes/purchaseOrderRoutes");
const auditLogRoutes = require("./routes/auditRoutes");
const notificationRoutes = require('./routes/notificationRoutes');


const app = express();

// middlewares
app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

connectDB();
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/vendors", vendorRoutes);
app.use("/api/v1/requests", requestRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/po", poRoutes);
app.use("/api/v1/audit-log", auditLogRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));




// serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server listening on port ${PORT}`);
});
