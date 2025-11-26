import { models } from "../models/index.js";

class createComment {
  async createPostComment(userId, postId, content) {
    const user = await models.User.findByPk(userId);
    if (!user) throw { status: 401, message: "Unathorized" };

    const post = await models.post.findByPk({ where: { postId } });
    if (!post) throw { status: 404, message: "Post not found " };

    const comment = await models.comment.create({ userId, postId, content });
    return models.comment.findByPk(comment.id, {
      include: [{ model: models.user, as: "user", attributes: ["id", "name"] }],
    });
  }

  async listCommentOnPost(postId) {
    return models.comment.findAll({
      where: { postId },
      order: [["createdAt", "ASC"]],
      include: [{ model: models.user, as: "user", attributes: ["id", "name"] }],
    });
  }
}

export { createComment };
