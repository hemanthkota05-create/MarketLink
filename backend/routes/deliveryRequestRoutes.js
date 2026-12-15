
const express = require("express");
const router = express.Router();

const {
  verifyToken,
  allowRoles
} = require("../middleware/authMiddleware");

const {
  createRequest,
  getTraderRequests,
  getOpenRequests
} = require("../controllers/deliveryRequestController");

// Trader creates a delivery request
router.post(
  "/",
  verifyToken,
  allowRoles("TRADER"),
  createRequest
);

// Trader views their own requests
router.get(
  "/my-requests",
  verifyToken,
  allowRoles("TRADER"),
  getTraderRequests
);

// Delivery partner views open requests
router.get(
  "/open",
  verifyToken,
  allowRoles("PARTNER"),
  getOpenRequests
);

module.exports = router;
