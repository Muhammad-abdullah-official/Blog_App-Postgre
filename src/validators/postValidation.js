import joi from "joi";

const validatePost = joi.object({
  title: joi.string().min(3).required(),
  content: joi.string().min(6).required(),
  public: joi.boolean().default(false),
  tags: joi.array().items(joi.string()).optional(),
});

export { validatePost };
