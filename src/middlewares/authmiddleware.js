import jwt from "jsonwebtoken";

const JWT_ACCESS_SECRET = process.env.ACCESS_SECRET_KEY;

/**
 * Main Authentication Middleware
 * Supports: Cookie (web) + Bearer Header (mobile/API)
 * Short-lived access token + jti for revocation
 */
const authMiddleware = async (req, res, next) => {
  let token = null;

  // 1. Prefer httpOnly cookie (best for web apps)
  if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
    req.authMethod = "cookie";
  }
  // 2. Fallback to Bearer header (APIs, mobile, Postman)
  else if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
    req.authMethod = "bearer";
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided.",
    });
  }

  try {
    // Critical: Enforce HS256 algorithm  (prevents attacks)
    const verified = jwt.verify(token, JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
    });

    // Attach minimal safe user data → Clean & secure
    req.user = {
      id: verified.id,
      jti: verified.jti, // For revocation/blacklist
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired. Please refresh your session.",
        code: "TOKEN_EXPIRED",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Authentication failed.",
    });
  }
};

export { authMiddleware };
