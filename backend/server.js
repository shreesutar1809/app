const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// CONNECT MONGODB
// ===============================
connectDB();

// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
    res.json({
        message: "🎨 Canvas Corner Backend is running!"
    });
});

// ===============================
// PRODUCT ROUTES
// ===============================
app.use("/products", productRoutes);

// ===============================
// SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`🎨 Canvas Corner Backend running on port ${PORT}`);
});