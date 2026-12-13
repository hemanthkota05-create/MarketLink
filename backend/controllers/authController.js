
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER A NEW USER
exports.register = async (req, res) => {
  let connection;

  try {
    const {
      fullName,
      email,
      phone,
      password,
      role,
      businessName,
      businessType,
      businessAddress,
      city,
      state,
      licenseNumber
    } = req.body;

    // 1. Validate required fields
    if (!fullName || !email || !phone || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    // 2. Only allow public trader and partner registration
    if (!["TRADER", "PARTNER"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    if (role === "TRADER" && !businessName) {
      return res.status(400).json({
        success: false,
        message: "Business name is required for traders."
      });
    }

    // 3. Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // 4. Start a database transaction
    connection = await db.getConnection();
    await connection.beginTransaction();

    // 5. Insert user account
    const [userResult] = await connection.execute(
      `INSERT INTO users
       (full_name, email, phone, password_hash, role, account_status)
       VALUES (?, ?, ?, ?, ?, 'ACTIVE')`,
      [
        fullName.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        passwordHash,
        role
      ]
    );

    const userId = userResult.insertId;

    // 6. Create the corresponding profile
    if (role === "TRADER") {
      await connection.execute(
        `INSERT INTO traders
         (user_id, business_name, business_type,
          business_address, city, state)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          userId,
          businessName.trim(),
          businessType || null,
          businessAddress || null,
          city || null,
          state || null
        ]
      );
    } else {
      await connection.execute(
        `INSERT INTO delivery_partners
         (user_id, license_number, verification_status,
          availability_status)
         VALUES (?, ?, 'PENDING', 'OFFLINE')`,
        [userId, licenseNumber || null]
      );
    }

    await connection.commit();

    // 7. Generate JWT token
    const token = jwt.sign(
  {
    userId: userId,
    role: role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

    return res.status(201).json({
      success: true,
      message: "Registration successful!",
      token,
      user: {
        userId,
        fullName,
        email: email.trim().toLowerCase(),
        role
      }
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email or another unique field already exists."
      });
    }

    console.error("Registration error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};


// LOGIN AN EXISTING USER
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    // Find user by email
    const [users] = await db.execute(
      `SELECT user_id, full_name, email,
              password_hash, role, account_status
       FROM users
       WHERE email = ?`,
      [email.trim().toLowerCase()]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const user = users[0];

    // Check account status
    if (user.account_status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your account is not active."
      });
    }

    // Compare entered password with stored hash
    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        userId: user.user_id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        userId: user.user_id,
        fullName: user.full_name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again."
    });
  }
};
