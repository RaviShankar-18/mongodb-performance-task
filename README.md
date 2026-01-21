# MongoDB Performance Task - 1 Million Records

Backend performance testing project demonstrating efficient handling of large datasets using MongoDB with batch insertion, indexing, pagination, and filtering capabilities.

## 🎯 Project Overview

This project showcases:
- **Batch insertion** of 1 million employee records
- **Optimized database queries** using MongoDB indexes
- **RESTful API** with pagination and multiple filter options
- **Performance monitoring** with execution time tracking

## 📁 Project Structure

```
mongodb-performance-task/
├── controllers/
│   └── employee.controller.js    # Business logic
├── db/
│   └── db.connect.js             # Database connection
├── models/
│   └── employee.model.js         # Mongoose schema with indexes
├── routes/
│   └── employee.routes.js        # API endpoints
├── scripts/
│   └── insertData.js             # Batch insertion script
├── .env                          # Environment variables (not in repo)
├── .gitignore
├── index.js                      # Express server
├── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### 1. Clone the Repository
```bash
git clone https://github.com/RaviShankar-18/mongodb-performance-task.git
cd mongodb-performance-task
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB=mongodb://localhost:27017/employee_performance_db
```

**Note:** Replace with your MongoDB connection string if using MongoDB Atlas.

### 4. Insert 1 Million Records
```bash
npm run insert
```
⏱️ This will take approximately 2-5 minutes. You'll see progress in the console:
```
✓ Inserted 10,000/1,000,000 records (1.0%)
✓ Inserted 20,000/1,000,000 records (2.0%)
...
✅ Insertion completed in 233.66 seconds
```

### 5. Start the Server
```bash
npm start
```
Server will run on `http://localhost:3000`

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Get All Employees (with Pagination & Filters)
```http
GET /api/employees
```

#### Query Parameters
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `page` | Number | Page number | `1` |
| `limit` | Number | Records per page | `20` |
| `status` | String | Filter by status | `active` |
| `department` | String | Filter by department | `Engineering` |
| `city` | String | Filter by city | `Bangalore` |
| `startDate` | Date | Join date from | `2024-01-01` |
| `endDate` | Date | Join date to | `2024-12-31` |
| `minSalary` | Number | Minimum salary | `50000` |
| `maxSalary` | Number | Maximum salary | `100000` |

#### Example Requests

**1. Simple pagination:**
```
GET /api/employees?page=1&limit=20
```

**2. Filter by department:**
```
GET /api/employees?department=Engineering
```

**3. Filter by status and city:**
```
GET /api/employees?status=active&city=Bangalore
```

**4. Date range filter:**
```
GET /api/employees?startDate=2024-01-01&endDate=2024-12-31
```

**5. Salary range:**
```
GET /api/employees?minSalary=50000&maxSalary=100000
```

**6. Combined filters with pagination:**
```
GET /api/employees?page=2&limit=50&status=active&department=Engineering&city=Bangalore&startDate=2023-01-01
```

### 2. Get Employee by ID
```http
GET /api/employees/:employeeId
```

**Example:**
```
GET /api/employees/500000
```

### 3. Get Department Statistics
```http
GET /api/employees/stats/department
```

Returns aggregated statistics grouped by department (total employees, average salary, min/max salary).

## 📊 Response Format

```json
{
  "success": true,
  "data": [
    {
      "employeeId": 1,
      "firstName": "Rahul",
      "lastName": "Sharma",
      "email": "rahul.sharma1@company.com",
      "department": "Engineering",
      "designation": "Senior Developer",
      "salary": 85000,
      "city": "Bangalore",
      "joinDate": "2023-05-15T00:00:00.000Z",
      "status": "active",
      "projectsCompleted": 12
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 50000,
    "totalRecords": 1000000,
    "limit": 20,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "filters": {
    "status": "active",
    "department": "Engineering"
  },
  "executionTime": "25ms"
}
```

## ⚡ Performance Metrics

### Insertion Performance
- **Total Records**: 1,000,000
- **Batch Size**: 10,000 records per batch
- **Insertion Time**: ~230-250 seconds (3-4 minutes)
- **Strategy**: Batch insertion to reduce memory overhead

### Query Performance
| Operation | With Indexes | Without Indexes |
|-----------|--------------|-----------------|
| Simple Filter | 10-30ms | 3000-5000ms |
| Date Range | 15-40ms | 4000-6000ms |
| Multiple Filters | 20-50ms | 5000-8000ms |

**Performance Improvement**: ~100-200x faster with proper indexing

## 🗃️ Database Schema

### Employee Model
```javascript
{
  employeeId: Number (unique),
  firstName: String,
  lastName: String,
  email: String,
  department: String (enum),
  designation: String,
  salary: Number,
  city: String,
  joinDate: Date,
  status: String (enum: active, inactive, on-leave, resigned),
  projectsCompleted: Number,
  timestamps: true
}
```

### Indexes
The following indexes are automatically created for optimal query performance:
- `employeeId` (unique)
- `department + status` (compound index)
- `joinDate` (descending)
- `salary`
- `city`

## 🛠️ Technical Concepts

### 1. Batch Insertion
- Inserts data in chunks of 10,000 records
- Reduces network overhead (100 calls vs 1M calls)
- Prevents memory overflow

### 2. Database Indexing
- Creates indexes on frequently queried fields
- Improves query performance by 100-200x
- Trade-off: Slightly slower writes, much faster reads

### 3. Pagination
- Uses MongoDB's `skip()` and `limit()`
- Formula: `skip = (page - 1) × limit`
- Prevents loading all records into memory

### 4. Query Optimization
- Uses MongoDB operators: `$gte`, `$lte`, `$gt`, `$lt`
- Combines multiple filters efficiently
- Tracks execution time for monitoring

## 📚 Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)
- **dotenv** - Environment variable management

## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- ✅ Handling large datasets efficiently
- ✅ Database performance optimization
- ✅ RESTful API design
- ✅ Pagination implementation
- ✅ Query optimization techniques
- ✅ Async/await patterns
- ✅ Error handling

## 🔮 Future Enhancements

- [ ] Implement cursor-based pagination for deep pagination
- [ ] Add caching layer (Redis) for frequent queries
- [ ] Implement data export functionality (CSV/Excel)
- [ ] Add authentication and authorization
- [ ] Deploy to production (MongoDB Atlas + Vercel/Railway)

## 📝 License

This project is created for educational and assessment purposes.

## 👨‍💻 Author

**Ravi Shankar**
- GitHub: [@RaviShankar-18](https://github.com/RaviShankar-18)

---

⭐ If you found this project helpful, please consider giving it a star!