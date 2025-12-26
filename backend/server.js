require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

// Connect DB
connectDB();

app.use(express.json());

// Routes
app.use("/api/email", require("./routes/emailRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});