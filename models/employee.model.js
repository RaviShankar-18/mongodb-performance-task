const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: Number,
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
      enum: [
        "Engineering",
        "Sales",
        "Marketing",
        "HR",
        "Finance",
        "Operations",
        "IT",
        "Support",
      ],
    },
    designation: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    joinDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "on-leave", "resigned"],
      default: "active",
    },
    projectsCompleted: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

// Create indexes for efficient filtering
employeeSchema.index({ department: 1, status: 1 });
employeeSchema.index({ joinDate: -1 });
employeeSchema.index({ salary: 1 });
employeeSchema.index({ city: 1 });
// employeeSchema.index({ employeeId: 1 });

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
