import db from "../config/db.js";

// Add Student
export const addStudent = (req, res) => {
  const { name, email, role, course_id } = req.body;

  // Validation
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  if (!course_id) {
    return res.status(400).json({ message: "Course ID is required" });
  }

  // Validate course exists
  db.query("SELECT * FROM courses WHERE course_id = ?", [course_id], (err, course) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (course.length === 0) {
      return res.status(400).json({ message: "Course not found" });
    }

    // Check if email already exists
    db.query("SELECT * FROM students WHERE email = ?", [email], (err, existingStudent) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (existingStudent.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const sql = "INSERT INTO students (name, email, role, course_id) VALUES (?, ?, ?, ?)";
      db.query(sql, [name, email, role || "student", course_id], (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Email already exists" });
          }
          return res.status(500).json({ message: "Database error", error: err });
        }
        res.status(201).json({ 
          message: "Student added successfully", 
          studentId: result.insertId 
        });
      });
    });
  });
};

// Get all Students with course information
export const getStudents = (req, res) => {
  const sql = `
    SELECT 
      students.student_id,
      students.name,
      students.email,
      students.role,
      students.course_id,
      courses.course_name,
      courses.course_code,
      courses.course_duration
    FROM students
    LEFT JOIN courses ON students.course_id = courses.course_id
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Get students by course ID
export const getStudentsByCourse = (req, res) => {
  const courseId = req.params.courseId;
  const sql = `
    SELECT 
      students.student_id,
      students.name,
      students.email,
      students.role,
      students.course_id,
      courses.course_name,
      courses.course_code,
      courses.course_duration
    FROM students
    JOIN courses ON students.course_id = courses.course_id
    WHERE students.course_id = ?
  `;
  db.query(sql, [courseId], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) {
      return res.status(404).json({ message: "No students found for this course" });
    }
    res.json(result);
  });
};

// Get student by ID with course information
export const getStudentById = (req, res) => {
  const studentId = req.params.id;
  const sql = `
    SELECT 
      students.student_id,
      students.name,
      students.email,
      students.role,
      students.course_id,
      courses.course_name,
      courses.course_code,
      courses.course_duration
    FROM students
    LEFT JOIN courses ON students.course_id = courses.course_id
    WHERE students.student_id = ?
  `;
  db.query(sql, [studentId], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(result[0]);
  });
};

// Update Student
export const updateStudent = (req, res) => {
  const studentId = req.params.id;
  const { name, email, role, course_id } = req.body;

  // If course_id is provided, validate it exists
  if (course_id !== undefined && course_id !== null) {
    db.query("SELECT * FROM courses WHERE course_id = ?", [course_id], (err, course) => {
      if (err) return res.status(500).json(err);
      if (course.length === 0) return res.status(400).json({ message: "Course not found" });

      // Build update query dynamically based on provided fields
      const updates = [];
      const values = [];

      if (name !== undefined) {
        updates.push("name = ?");
        values.push(name);
      }
      if (email !== undefined) {
        updates.push("email = ?");
        values.push(email);
      }
      if (role !== undefined) {
        updates.push("role = ?");
        values.push(role);
      }
      if (course_id !== undefined) {
        updates.push("course_id = ?");
        values.push(course_id);
      }

      if (updates.length === 0) {
        return res.status(400).json({ message: "No fields to update" });
      }

      values.push(studentId);
      const sql = `UPDATE students SET ${updates.join(", ")} WHERE student_id = ?`;
      
      db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student updated successfully" });
      });
    });
  } else {
    // No course_id provided, proceed with other updates
    const updates = [];
    const values = [];

    if (name !== undefined) {
      updates.push("name = ?");
      values.push(name);
    }
    if (email !== undefined) {
      updates.push("email = ?");
      values.push(email);
    }
    if (role !== undefined) {
      updates.push("role = ?");
      values.push(role);
    }

    if (updates.length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    values.push(studentId);
    const sql = `UPDATE students SET ${updates.join(", ")} WHERE student_id = ?`;
    
    db.query(sql, values, (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json({ message: "Student updated successfully" });
    });
  }
};

// Delete Student
export const deleteStudent = (req, res) => {
  const studentId = req.params.id;
  
  // Check if student exists
  db.query("SELECT * FROM students WHERE student_id = ?", [studentId], (err, student) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (student.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Delete student (course relationship is handled by foreign key constraints)
    db.query("DELETE FROM students WHERE student_id = ?", [studentId], (err, result) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json({ message: "Student deleted successfully" });
    });
  });
};
