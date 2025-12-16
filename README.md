# SciQus Backend - Student and Course Management System

A backend system for managing students and their associated courses with role-based authentication.

## Features

- **Student Management**
  - Add student with course assignment
  - Retrieve all students with course information
  - Retrieve students by course ID
  - Get student by ID
  - Update student details (including course reassignment)
  - Delete student records

- **Course Management**
  - Add new courses
  - Retrieve all courses
  - Get course by ID

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Admin/Student)
  - Admin: Full access to all operations
  - Student: Can only view their own data and course information

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JSON Web Tokens (JWT)

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sciqus-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sciqus_db

# Server Configuration
PORT=5000

# JWT Secret (use a strong random string in production)
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

4. Set up the database:
   - Create a MySQL database named `sciqus_db`
   - Run the SQL scripts to create tables (see Database Schema section)

## Database Schema

### Courses Table
```sql
CREATE TABLE courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(100),
  course_code VARCHAR(50) UNIQUE,
  course_duration INT
);
```

### Students Table
```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100),
  role ENUM('admin', 'student'),
  course_id INT,
  FOREIGN KEY (course_id) REFERENCES courses(course_id)
);
```

## Running the Application

Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000` (or the port specified in your `.env` file).

## API Endpoints

### Authentication

#### Login
- **POST** `/api/auth/login`
- **Body**: `{ "email": "student@example.com" }`
- **Response**: `{ "token": "jwt_token_here" }`

### Students

#### Add Student (Admin only)
- **POST** `/api/students`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "course_id": 1
  }
  ```

#### Get All Students (Authenticated)
- **GET** `/api/students`
- **Headers**: `Authorization: Bearer <token>`

#### Get Students by Course (Authenticated)
- **GET** `/api/students/course/:courseId`
- **Headers**: `Authorization: Bearer <token>`

#### Get Student by ID (Own data or Admin)
- **GET** `/api/students/:id`
- **Headers**: `Authorization: Bearer <token>`

#### Update Student (Own data or Admin)
- **PUT** `/api/students/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
  ```json
  {
    "name": "John Updated",
    "email": "john.updated@example.com",
    "role": "student",
    "course_id": 2
  }
  ```

#### Delete Student (Admin only)
- **DELETE** `/api/students/:id`
- **Headers**: `Authorization: Bearer <token>`

### Courses

#### Add Course (Admin only)
- **POST** `/api/courses`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
  ```json
  {
    "course_name": "Computer Science",
    "course_code": "CS101",
    "course_duration": 36
  }
  ```

#### Get All Courses (Authenticated)
- **GET** `/api/courses`
- **Headers**: `Authorization: Bearer <token>`

#### Get Course by ID (Authenticated)
- **GET** `/api/courses/:id`
- **Headers**: `Authorization: Bearer <token>`

## Testing with Postman

1. **Login** to get a JWT token:
   - POST to `/api/auth/login` with email in body
   - Copy the token from the response

2. **Use the token** in subsequent requests:
   - Add header: `Authorization: Bearer <your_token>`

3. **Test endpoints**:
   - Create a course (Admin)
   - Add students (Admin)
   - View students and courses
   - Update/Delete as needed

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- JWT-based authentication
- Role-based access control
- Input validation
- SQL injection protection (parameterized queries)
- Email uniqueness validation

## Project Structure

```
sciqus-backend/
├── src/
│   ├── config/
│   │   └── db.js          # Database configuration
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   └── studentController.js
│   ├── middleware/
│   │   └── authMiddleware.js  # Authentication & authorization middleware
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── studentRoutes.js
│   └── server.js          # Application entry point
├── .env                   # Environment variables (create this)
├── package.json
└── README.md
```

## License

ISC

