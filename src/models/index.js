import userModel from "./user.js";
import PostModel from "./post.js";
import commentModel from "./comment.js";
import tagModel from "./tag.js";
import { sequelize } from "../config/db.js";

const models = {};
models.user = userModel(sequelize);
models.post = PostModel(sequelize);
models.comment = commentModel(sequelize);
models.tag = tagModel(sequelize);

Object.values(models)
  .filter((m) => typeof m.associate === "function")
  .forEach((m) => typeof m.associate(models));

export { models, sequelize };
