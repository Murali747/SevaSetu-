const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
    getPendingProviders,
    approveProvider,
    rejectProvider
} = require("../controllers/adminController");

// View pending providers
router.get("/pending-providers", protect, admin, getPendingProviders);

// Approve provider
router.put("/approve/:id", protect, admin, approveProvider);

// Reject provider
router.put("/reject/:id", protect, admin, rejectProvider);

module.exports = router;