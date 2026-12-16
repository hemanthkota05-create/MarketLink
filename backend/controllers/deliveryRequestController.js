
const db = require("../config/db");

// Allowed vehicle types
const allowedVehicles = [
  "BIKE",
  "AUTO",
  "MINI_TRUCK",
  "HEAVY_TRUCK"
];

// Validate delivery request data
const validateRequest = (data) => {
  const {
    pickup_city,
    delivery_city,
    pickup_address,
    delivery_address,
    goods_description,
    weight_kg,
    vehicle_type,
    delivery_date
  } = data;

  if (
    !pickup_city?.trim() ||
    !delivery_city?.trim() ||
    !pickup_address?.trim() ||
    !delivery_address?.trim() ||
    !goods_description?.trim() ||
    weight_kg === undefined ||
    weight_kg === null ||
    !vehicle_type ||
    !delivery_date
  ) {
    return "Please fill in all required fields.";
  }

  if (!Number.isFinite(Number(weight_kg)) || Number(weight_kg) <= 0) {
    return "Weight must be greater than zero.";
  }

  if (!allowedVehicles.includes(vehicle_type)) {
    return "Invalid vehicle type.";
  }

  return null;
};


// CREATE A DELIVERY REQUEST
exports.createRequest = async (req, res) => {
  try {
    const validationError = validateRequest(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const {
      pickup_city,
      delivery_city,
      pickup_address,
      delivery_address,
      goods_description,
      weight_kg,
      vehicle_type,
      delivery_date
    } = req.body;

    const [traders] = await db.execute(
      "SELECT trader_id FROM traders WHERE user_id = ?",
      [req.user.userId]
    );

    if (traders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Trader profile not found."
      });
    }

    const [result] = await db.execute(
      `INSERT INTO delivery_requests (
        trader_id,
        pickup_city,
        delivery_city,
        pickup_address,
        delivery_address,
        goods_description,
        weight_kg,
        vehicle_type,
        delivery_date,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'OPEN')`,
      [
        traders[0].trader_id,
        pickup_city.trim(),
        delivery_city.trim(),
        pickup_address.trim(),
        delivery_address.trim(),
        goods_description.trim(),
        Number(weight_kg),
        vehicle_type,
        delivery_date
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Delivery request created successfully.",
      requestId: result.insertId
    });

  } catch (error) {
    console.error("Create request error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create delivery request."
    });
  }
};


// READ: GET REQUESTS CREATED BY LOGGED-IN TRADER
exports.getTraderRequests = async (req, res) => {
  try {
    const [requests] = await db.execute(
      `SELECT dr.*
       FROM delivery_requests dr
       INNER JOIN traders t
         ON dr.trader_id = t.trader_id
       WHERE t.user_id = ?
       ORDER BY dr.request_id DESC`,
      [req.user.userId]
    );

    return res.status(200).json({
      success: true,
      requests
    });

  } catch (error) {
    console.error("Get trader requests error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch delivery requests."
    });
  }
};


// READ: GET ALL OPEN REQUESTS FOR DELIVERY PARTNERS
exports.getOpenRequests = async (req, res) => {
  try {
    const [requests] = await db.execute(
      `SELECT dr.*
       FROM delivery_requests dr
       WHERE dr.status = 'OPEN'
       ORDER BY dr.request_id DESC`
    );

    return res.status(200).json({
      success: true,
      requests
    });

  } catch (error) {
    console.error("Get open requests error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch open delivery requests."
    });
  }
};


// UPDATE A DELIVERY REQUEST
exports.updateRequest = async (req, res) => {
  try {
    const requestId = req.params.id;

    if (!/^[1-9]\d*$/.test(requestId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery request ID."
      });
    }

    const validationError = validateRequest(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const {
      pickup_city,
      delivery_city,
      pickup_address,
      delivery_address,
      goods_description,
      weight_kg,
      vehicle_type,
      delivery_date
    } = req.body;

    // Verify request ownership
    const [requests] = await db.execute(
      `SELECT dr.request_id, dr.status
       FROM delivery_requests dr
       INNER JOIN traders t
         ON dr.trader_id = t.trader_id
       WHERE dr.request_id = ?
         AND t.user_id = ?`,
      [requestId, req.user.userId]
    );

    if (requests.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Delivery request not found."
      });
    }

    if (requests[0].status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only open requests can be updated."
      });
    }

    await db.execute(
      `UPDATE delivery_requests
       SET pickup_city = ?,
           delivery_city = ?,
           pickup_address = ?,
           delivery_address = ?,
           goods_description = ?,
           weight_kg = ?,
           vehicle_type = ?,
           delivery_date = ?
       WHERE request_id = ?`,
      [
        pickup_city.trim(),
        delivery_city.trim(),
        pickup_address.trim(),
        delivery_address.trim(),
        goods_description.trim(),
        Number(weight_kg),
        vehicle_type,
        delivery_date,
        requestId
      ]
    );

    return res.status(200).json({
      success: true,
      message: "Delivery request updated successfully."
    });

  } catch (error) {
    console.error("UPDATE ERROR DETAILS:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update delivery request."
    });
  }
};


// DELETE: CANCEL A DELIVERY REQUEST (SOFT DELETE)
exports.deleteRequest = async (req, res) => {
  try {
    const requestId = req.params.id;

    if (!/^[1-9]\d*$/.test(requestId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery request ID."
      });
    }

    // Verify ownership and current status
    const [requests] = await db.execute(
      `SELECT dr.request_id, dr.status
       FROM delivery_requests dr
       INNER JOIN traders t
         ON dr.trader_id = t.trader_id
       WHERE dr.request_id = ?
         AND t.user_id = ?`,
      [requestId, req.user.userId]
    );

    if (requests.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Delivery request not found."
      });
    }

    if (requests[0].status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only open requests can be cancelled."
      });
    }

    await db.execute(
      `UPDATE delivery_requests
       SET status = 'CANCELLED'
       WHERE request_id = ?`,
      [requestId]
    );

    return res.status(200).json({
      success: true,
      message: "Delivery request cancelled successfully."
    });

  } catch (error) {
    console.error("DELETE ERROR DETAILS:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to cancel delivery request."
    });
  }
};
