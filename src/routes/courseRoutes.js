import express from "express";
import { addCourse, getCourses, getCourseById } from "../controllers/courseController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, isAdmin, addCourse);      // Add course (Admin only)
router.get("/", verifyToken, getCourses);                // Get all courses (Authenticated)
router.get("/:id", verifyToken, getCourseById);         // Get course by ID (Authenticated)

export default router;
