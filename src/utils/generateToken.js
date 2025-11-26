import jwt from "jsonwebtoken";
import config from "../config/index.js";
import crypto from "crypto";

const generateToken = (user) => {
  const jti = crypto.randomUUID();
  const tokenPayload = {
    id: user.id,
    jti,
  };
  const accesstoken = jwt.sign(tokenPayload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
    algorithm: "HS256",
  });
  return accesstoken;
};

export { generateToken };
