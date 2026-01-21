const mongoose = require("mongoose");
require("dotenv").config();
const Employee = require("../models/employee.model");

const mongoUri = process.env.MONGODB;

// Sample data arrays
const firstNames = [
  "Rahul",
  "Priya",
  "Amit",
  "Sneha",
  "Vikram",
  "Anjali",
  "Rajesh",
  "Pooja",
  "Arjun",
  "Kavita",
  "Suresh",
  "Divya",
  "Karan",
  "Neha",
  "Ravi",
];

const lastNames = [
  "Sharma",
  "Patel",
  "Kumar",
  "Singh",
  "Reddy",
  "Verma",
  "Gupta",
  "Joshi",
  "Nair",
  "Iyer",
  "Desai",
  "Mehta",
  "Rao",
  "Khan",
  "Agarwal",
];

const departments = [
  "Engineering",
  "Sales",
  "Marketing",
  "HR",
  "Finance",
  "Operations",
  "IT",
  "Support",
];

const designations = [
  "Junior Developer",
  "Senior Developer",
  "Team Lead",
  "Manager",
  "Senior Manager",
  "Analyst",
  "Specialist",
  "Executive",
  "Associate",
];

const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
];

const statuses = ["active", "inactive", "on-leave", "resigned"];

// Generate random employee data
function generateEmployee(id) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  return {
    employeeId: id,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@company.com`,
    department: departments[Math.floor(Math.random() * departments.length)],
    designation: designations[Math.floor(Math.random() * designations.length)],
    salary: Math.floor(Math.random() * 150000) + 30000, // 30k-180k
    city: cities[Math.floor(Math.random() * cities.length)],
    joinDate: new Date(
      Date.now() - Math.floor(Math.random() * 365 * 5 * 24 * 60 * 60 * 1000),
    ), // Last 5 years
    status: statuses[Math.floor(Math.random() * statuses.length)],
    projectsCompleted: Math.floor(Math.random() * 50),
  };
}

async function insertEmployees() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    console.log("Connected successfully!\n");

    // Clear existing data
    console.log("Clearing existing employees...");
    await Employee.deleteMany({});
    console.log("Database cleared\n");

    const TOTAL_RECORDS = 1000000;
    const BATCH_SIZE = 10000;

    console.log("Starting insertion of 1 Million records...");
    console.log("This will take approximately 2-5 minutes\n");

    const startTime = Date.now();

    for (let i = 0; i < TOTAL_RECORDS; i += BATCH_SIZE) {
      const batch = [];
      const limit = Math.min(i + BATCH_SIZE, TOTAL_RECORDS);

      for (let j = i; j < limit; j++) {
        batch.push(generateEmployee(j + 1));
      }

      await Employee.insertMany(batch, { ordered: false });

      const progress = ((limit / TOTAL_RECORDS) * 100).toFixed(1);
      console.log(
        `✓ Inserted ${limit.toLocaleString()}/${TOTAL_RECORDS.toLocaleString()} records (${progress}%)`,
      );
    }

    const insertTime = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\n✅ Insertion completed in ${insertTime} seconds`);

    // Get collection stats
    const count = await Employee.countDocuments();
    console.log(`\n📊 Total employees in database: ${count.toLocaleString()}`);

    console.log("\n✅ Data insertion completed successfully!");
    console.log("\nYou can now:");
    console.log("1. Start the server: npm start");
    console.log("2. Test the API endpoints");

    await mongoose.connection.close();
    console.log("\nDatabase connection closed");
  } catch (error) {
    console.error("❌ Error inserting data:", error.message);
    process.exit(1);
  }
}

insertEmployees();
