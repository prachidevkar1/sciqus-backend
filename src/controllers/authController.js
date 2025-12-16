import db from "../config/db.js";
import jwt from "jsonwebtoken";

export const login = (req, res) => {
  const { email } = req.body;

  // Validation
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: "JWT_SECRET is not configured" });
  }

  // Check if user exists
  db.query("SELECT * FROM students WHERE email = ?", [email], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = result[0];

    // Generate JWT token
    try {
      const token = jwt.sign(
        { id: user.student_id, role: user.role, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.json({ 
        token,
        user: {
          id: user.student_id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      return res.status(500).json({ message: "Error generating token", error: error.message });
    }
  });
};
