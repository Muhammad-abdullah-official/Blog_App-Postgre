import bcrypt from "bcryptjs";

const hashedPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

const comparePassword = async (password, hash) => {
  const isMatch = bcrypt.compare(password, hash);
  return isMatch;
};

export { hashedPassword, comparePassword };
