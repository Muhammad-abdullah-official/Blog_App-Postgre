import joi from "joi";

const validateUserRegistration = joi.object({
  name: joi.string().min(3).max(70),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

const validateUserLogin = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

export { validateUserRegistration, validateUserLogin };
