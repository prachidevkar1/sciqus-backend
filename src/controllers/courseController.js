import db from "../config/db.js";

// Add a new course
export const addCourse = (req, res) => {
  const { course_name, course_code, course_duration } = req.body;

  // Validation
  if (!course_name || !course_code) {
    return res.status(400).json({ message: "Course name and course code are required" });
  }

  if (!course_duration || course_duration <= 0) {
    return res.status(400).json({ message: "Course duration must be a positive number" });
  }

  // Check if course_code already exists
  db.query("SELECT * FROM courses WHERE course_code = ?", [course_code], (err, existingCourse) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (existingCourse.length > 0) {
      return res.status(400).json({ message: "Course code already exists" });
    }

    const sql = "INSERT INTO courses (course_name, course_code, course_duration) VALUES (?, ?, ?)";
    db.query(sql, [course_name, course_code, course_duration], (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ message: "Course code already exists" });
        }
        return res.status(500).json({ message: "Database error", error: err });
      }
      res.status(201).json({ 
        message: "Course added successfully", 
        courseId: result.insertId 
      });
    });
  });
};

// Get all courses
export const getCourses = (req, res) => {
  db.query("SELECT * FROM courses", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Get course by ID
export const getCourseById = (req, res) => {
  const courseId = req.params.id;
  db.query("SELECT * FROM courses WHERE course_id = ?", [courseId], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(result[0]);
  });
};