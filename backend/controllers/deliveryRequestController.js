
const db = require("../config/db");

// CREATE A DELIVERY REQUEST
exports.createRequest = async (req, res) => {
  try {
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

    if (
      !pickup_city ||
      !delivery_city ||
      !pickup_address ||
      !delivery_address ||
      !goods_description ||
      !weight_kg ||
      !vehicle_type ||
      !delivery_date
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields."
      });
    }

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

    const traderId = traders[0].trader_id;

    const [result] = await db.execute(
      `INSERT INTO delivery_requests
      (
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
        traderId,
        pickup_city,
        delivery_city,
        pickup_address,
        delivery_address,
        goods_description,
        weight_kg,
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


// GET REQUESTS CREATED BY THE LOGGED-IN TRADER
exports.getTraderRequests = async (req, res) => {
  try {
    const [requests] = await db.execute(
      `SELECT dr.*
       FROM delivery_requests dr
       INNER JOIN traders t ON dr.trader_id = t.trader_id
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


// GET ALL OPEN REQUESTS FOR DELIVERY PARTNERS
exports.getOpenRequests = async (req, res) => {
  try {
    const [requests] = await db.execute(
      `SELECT *
       FROM delivery_requests
       WHERE status = 'OPEN'
       ORDER BY request_id DESC`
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
