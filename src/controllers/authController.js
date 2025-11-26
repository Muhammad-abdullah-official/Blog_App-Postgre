import { authService } from "../services/authService.js";
import {
  validateUserRegistration,
  validateUserLogin,
} from "../validators/authValidation.js";

const registerUser = async (req, res, next) => {
  try {
    const { error, value } = validateUserRegistration.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const result = await authService.registerUser(value);
    if (result)
      return res.status(201).json({ result, message: "User Registered " });
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { error, value } = validateUserLogin.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const result = await authService.loginUser(value);
    if (result) res.status(201).json({ result, message: "Login success" });
  } catch (err) {
    next(err);
  }
};

export default { registerUser, loginUser };
