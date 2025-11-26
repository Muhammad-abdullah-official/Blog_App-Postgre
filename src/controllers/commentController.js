import { createComment } from "../services/commentService.js";
import { validateComment } from "../validators/commentValidation.js";

const createCommentsController = async (req, res, next) => {
  try {
    const { postId } = req.body;
    const { error, value } = validateComment.validate(req.body);
    if (error) return res.status(404).json({ message: error.message });

    const result = await createComment.createPostComment({
      value,
      postId,
      userId: req.user.id,
    });
    if (result)
      return res.status(201).json({ result, message: "Comment posted" });
  } catch (err) {
    next(err);
  }
};

const viewCommentsOnPost = async (req, res, next) => {
  const postId = req.params.postId;
  const result = await createComment.listCommentOnPost(postId);
  if (result)
    return res
      .status(201)
      .json({ result, message: "Comments loaded for this post" });
};

export default { createCommentsController, viewCommentsOnPost };
