const express = require("express");
const {
  getAllEmployees,
  getEmployeeById,
  getEmployeeStats,
} = require("../controllers/employee.controller");

const router = express.Router();

// GET /api/employees?page=1&limit=20&status=active&department=Engineering
router.get("/", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      department,
      city,
      startDate,
      endDate,
      minSalary,
      maxSalary,
    } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (department) filters.department = department;
    if (city) filters.city = city;
    if (startDate) filters.startDate = startDate;
    if (endDate) filters.endDate = endDate;
    if (minSalary) filters.minSalary = minSalary;
    if (maxSalary) filters.maxSalary = maxSalary;

    const result = await getAllEmployees(
      filters,
      parseInt(page),
      parseInt(limit),
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching employees",
      error: error.message,
    });
  }
});

// GET /api/employees/:employeeId
router.get("/:employeeId", async (req, res) => {
  try {
    const employee = await getEmployeeById(parseInt(req.params.employeeId));

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching employee",
      error: error.message,
    });
  }
});

// GET /api/employees/stats/department
router.get("/stats/department", async (req, res) => {
  try {
    const stats = await getEmployeeStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching stats",
      error: error.message,
    });
  }
});

module.exports = router;
