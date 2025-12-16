import express from "express";
import {
  addStudent,
  getStudents,
  getStudentById,
  getStudentsByCourse,
  updateStudent,
  deleteStudent
} from "../controllers/studentController.js";
import { verifyToken, isAdmin, canAccessOwnData } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes (for login)
// Protected routes with authentication
router.post("/", verifyToken, isAdmin, addStudent);                    // Add student (Admin only)
router.get("/", verifyToken, getStudents);                             // Get all students (Authenticated)
router.get("/course/:courseId", verifyToken, getStudentsByCourse);     // Get students by course (Authenticated)
router.get("/:id", verifyToken, canAccessOwnData, getStudentById);     // Get student by ID (Own data or Admin)
router.put("/:id", verifyToken, canAccessOwnData, updateStudent);      // Update student (Own data or Admin)
router.delete("/:id", verifyToken, isAdmin, deleteStudent);            // Delete student (Admin only)

export default router;
