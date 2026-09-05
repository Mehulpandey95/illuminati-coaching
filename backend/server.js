const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

// ===============================
// CORS CONFIGURATION
// ===============================
app.use(
  cors({
    origin: [
      "https://illuminati-coaching.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse JSON requests
app.use(express.json());

// ===============================
// HOME / SERVER TEST
// ===============================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ICC Backend is running 🚀",
  });
});

// ===============================
// DATABASE CONNECTION TEST
// ===============================
app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "PostgreSQL connected successfully 🚀",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// ===============================
// ENQUIRY API
// ===============================
app.post("/api/enquiries", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      course,
      message,
    } = req.body;

    // Required fields
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone are required",
      });
    }

    // Insert enquiry into PostgreSQL
    const result = await pool.query(
      `INSERT INTO enquiries
      (name, phone, email, course, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [
        name,
        phone,
        email || null,
        course || null,
        message || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully 🚀",
      enquiry: result.rows[0],
    });
  } catch (error) {
    console.error("Enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to submit enquiry",
    });
  }
});

// ===============================
// START SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ICC Backend running on port ${PORT}`);
});