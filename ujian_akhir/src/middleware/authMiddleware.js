const jwt = require("jsonwebtoken");

module.exports = (allowedRoles) => (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ msg: "Token required" });

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if user role is allowed
    if (allowedRoles && !allowedRoles.includes(decoded.role)) {
      return res.status(403).json({ msg: "Access denied" });
    }
    
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ msg: "Token invalid" });
  }
};
