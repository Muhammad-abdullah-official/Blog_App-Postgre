export default {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "nokey",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  dbPassword: process.env.DB_PASS,
};
