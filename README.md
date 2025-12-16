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


