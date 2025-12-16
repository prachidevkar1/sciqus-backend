-- SciQus Backend Database Schema
-- Database: sciqus_db

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS sciqus_db;
USE sciqus_db;

-- Create Courses Table
CREATE TABLE IF NOT EXISTS courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(100),
  course_code VARCHAR(50) UNIQUE NOT NULL,
  course_duration INT COMMENT 'Duration in months'
);

-- Create Students Table
CREATE TABLE IF NOT EXISTS students (
  student_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  role ENUM('admin', 'student') DEFAULT 'student',
  course_id INT,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL,
  INDEX idx_email (email),
  INDEX idx_course (course_id)
);

-- Insert sample courses
INSERT INTO courses (course_name, course_code, course_duration) VALUES
('Computer Science', 'CS101', 36),
('Mathematics', 'MATH101', 24),
('Physics', 'PHY101', 30),
('Chemistry', 'CHEM101', 30);

-- Insert sample students (optional - for testing)
-- Note: Make sure courses exist first
INSERT INTO students (name, email, role, course_id) VALUES
('Admin User', 'admin@sciqus.com', 'admin', 1),
('John Doe', 'john@example.com', 'student', 1),
('Jane Smith', 'jane@example.com', 'student', 2);

