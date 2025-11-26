import joi from "joi";

const validateComment = joi.object({
  content: joi.string().min(1),
});

export { validateComment };
