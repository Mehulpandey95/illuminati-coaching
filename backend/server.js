const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

// ===============================
// CORS CONFIGURATION
// ===============================

const allowedOrigins = [
  "https://illuminati-coaching.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without origin
      // (Postman, Railway health checks, etc.)
      if (!origin) {
        return callback(null, true);
      }

      // Allow main Vercel website
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Allow Vercel deployment/preview URLs
      if (
        /^https:\/\/illuminati-coaching-[a-z0-9-]+-mehulpandey95s-projects\.vercel\.app$/i.test(
          origin
        )
      ) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },

    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],

    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse JSON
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

    console.log("New enquiry received:", req.body);

    // Required fields
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone are required",
      });
    }

    // Insert into PostgreSQL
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

    console.log("Enquiry saved successfully:", result.rows[0]);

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
      error: error.message,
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