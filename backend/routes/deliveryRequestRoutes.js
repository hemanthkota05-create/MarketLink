
const express = require("express");
const router = express.Router();

const {
  verifyToken,
  allowRoles
} = require("../middleware/authMiddleware");

const {
  createRequest,
  getTraderRequests,
  getOpenRequests,
  updateRequest,
  deleteRequest
} = require("../controllers/deliveryRequestController");

// CREATE
router.post(
  "/",
  verifyToken,
  allowRoles("TRADER"),
  createRequest
);

// READ: Trader's own requests
router.get(
  "/my-requests",
  verifyToken,
  allowRoles("TRADER"),
  getTraderRequests
);

// READ: All open requests for partners
router.get(
  "/open",
  verifyToken,
  allowRoles("PARTNER"),
  getOpenRequests
);

// UPDATE
router.put(
  "/:id",
  verifyToken,
  allowRoles("TRADER"),
  updateRequest
);

// DELETE (CANCEL)
router.delete(
  "/:id",
  verifyToken,
  allowRoles("TRADER"),
  deleteRequest
);

module.exports = router;
