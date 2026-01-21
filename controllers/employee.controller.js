const Employee = require("../models/employee.model");

async function getAllEmployees(filters = {}, page = 1, limit = 20) {
  try {
    const query = {};

    // Apply filters
    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.department) {
      query.department = filters.department;
    }

    if (filters.city) {
      query.city = filters.city;
    }

    if (filters.startDate || filters.endDate) {
      query.joinDate = {};
      if (filters.startDate) {
        query.joinDate.$gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        query.joinDate.$lte = new Date(filters.endDate);
      }
    }

    if (filters.minSalary || filters.maxSalary) {
      query.salary = {};
      if (filters.minSalary) {
        query.salary.$gte = Number(filters.minSalary);
      }
      if (filters.maxSalary) {
        query.salary.$lte = Number(filters.maxSalary);
      }
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination
    const startTime = Date.now();

    const [employees, totalCount] = await Promise.all([
      Employee.find(query).select("-__v").skip(skip).limit(limit).lean(),
      Employee.countDocuments(query),
    ]);

    const executionTime = Date.now() - startTime;

    const totalPages = Math.ceil(totalCount / limit);

    return {
      success: true,
      data: employees,
      pagination: {
        currentPage: page,
        totalPages,
        totalRecords: totalCount,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      filters: filters,
      executionTime: `${executionTime}ms`,
    };
  } catch (error) {
    throw error;
  }
}

async function getEmployeeById(employeeId) {
  try {
    const employee = await Employee.findOne({ employeeId });
    return employee;
  } catch (error) {
    throw error;
  }
}

async function getEmployeeStats() {
  try {
    const startTime = Date.now();

    const stats = await Employee.aggregate([
      {
        $group: {
          _id: "$department",
          totalEmployees: { $sum: 1 },
          avgSalary: { $avg: "$salary" },
          minSalary: { $min: "$salary" },
          maxSalary: { $max: "$salary" },
        },
      },
      {
        $sort: { totalEmployees: -1 },
      },
    ]);

    const executionTime = Date.now() - startTime;

    return {
      success: true,
      data: stats,
      executionTime: `${executionTime}ms`,
    };
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  getEmployeeStats,
};
