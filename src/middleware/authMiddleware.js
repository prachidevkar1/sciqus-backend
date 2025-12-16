import jwt from "jsonwebtoken";

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token." });
  }
};

// Middleware to check if user is admin
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Admin role required." });
  }
};

// Middleware to check if user is student or admin
export const isStudentOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "student" || req.user.role === "admin")) {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Student or Admin role required." });
  }
};

// Middleware to check if user can access their own data
export const canAccessOwnData = (req, res, next) => {
  const userId = parseInt(req.params.id);
  if (req.user.role === "admin" || req.user.id === userId) {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. You can only access your own data." });
  }
};

