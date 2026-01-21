# MongoDB Performance Task - 1 Million Records

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file with:
```
PORT=3000
MONGODB=mongodb://localhost:27017/employee_performance_db
```

### 3. Insert 1 Million Records
```bash
npm run insert
```
This will take 2-5 minutes. You'll see progress in the console.

### 4. Start the Server
```bash
npm start
```

## API Endpoints

### 1. Get All Employees (with Pagination & Filters)
```
GET http://localhost:3000/api/employees
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 20)
- `status` - Filter by status (active, inactive, on-leave, resigned)
- `department` - Filter by department
- `city` - Filter by city
- `startDate` - Filter join date from (YYYY-MM-DD)
- `endDate` - Filter join date to (YYYY-MM-DD)
- `minSalary` - Minimum salary
- `maxSalary` - Maximum salary

**Example Requests:**

1. Simple pagination:
```
GET http://localhost:3000/api/employees?page=1&limit=20
```

2. Filter by department:
```
GET http://localhost:3000/api/employees?department=Engineering
```

3. Filter by status and city:
```
GET http://localhost:3000/api/employees?status=active&city=Bangalore
```

4. Date range filter:
```
GET http://localhost:3000/api/employees?startDate=2024-01-01&endDate=2024-12-31
```

5. Salary range:
```
GET http://localhost:3000/api/employees?minSalary=50000&maxSalary=100000
```

6. Combined filters with pagination:
```
GET http://localhost:3000/api/employees?page=2&limit=50&status=active&department=Engineering&city=Bangalore&startDate=2023-01-01
```

### 2. Get Employee by ID
```
GET http://localhost:3000/api/employees/12345
```

### 3. Get Department Statistics
```
GET http://localhost:3000/api/employees/stats/department
```

## Response Format

```json
{
  "success": true,
  "data": [...],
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

## Performance Metrics

- **Insertion Time**: 2-5 minutes for 1M records
- **Query Time (with indexes)**: 10-50ms
- **Query Time (without indexes)**: 3000-8000ms

## Database Indexes

Indexes are automatically created on:
- `employeeId`
- `department` + `status` (compound)
- `joinDate`
- `salary`
- `city`