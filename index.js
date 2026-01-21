const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { initializeDatabase } = require("./db/db.connect");

const employeeRoutes = require("./routes/employee.routes");

const app = express();

app.use(express.json());

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Initialize Database
initializeDatabase();

// Routes
app.use("/api/employees", employeeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Employee Performance Testing API is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
