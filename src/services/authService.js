import { models } from "../models/index.js";
import { hashedPassword, comparePassword } from "../utils/hashPassword.js";
import { generateToken } from "../utils/generateToken.js";

class authService {
  async registerUser({ name, email, password }) {
    const existingUser = models.user.findOne({ where: { email } });
    if (existingUser) throw { status: 401, message: "User already registered" };

    const hashPassword = await hashedPassword(password);
    const user = await models.user.create({
      name,
      email,
      password: hashPassword,
    });
    const token = generateToken({ id: user.id });

    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }

  async loginUser(email, password) {
    const existUser = await models.user.findOne({ where: { email } });
    if (!existUser) throw { status: 401, message: "Invalid credentials" };

    const matchPassword = await comparePassword(password);
    if (!matchPassword) throw { status: 401, message: "Invalid credentials" };

    const token = generateToken({ id: existUser.id });
    return {
      user: { id: existUser.id, name: existUser.name, email: existUser.email },
      token,
    };
  }
}

export { authService };
