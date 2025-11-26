import { postService } from "../services/postService.js";
import { validatePost } from "../validators/postValidation.js";

const createPost = async (req, res, next) => {
  try {
    const { error, value } = validatePost.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const result = await postService.createPost(value, req.user.id);
    if (result)
      return res.status(201).json({ result, message: "Post Created" });
  } catch (err) {
    next(err);
  }
};

const viewAllPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 10;

    const result = await postService.viewPosts(page, perPage);
    if (result)
      return res.status(201).json({ result, message: "Successfully loaded" });
  } catch (err) {
    next(err);
  }
};

const viewUserPost = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 10;
    const result = postService.viewAllPosts(page, perPage, req.user.id);
    if (result)
      return res
        .status(201)
        .json({ message: "Your posts loaded successfully" });
  } catch (err) {
    next(err);
  }
};

const viewBySlug = async (req, res, next) => {
  try {
    const post = await postService.getBySlug(req.params.slug);
    if (!post) return res.status(404).json({ message: "Post not found" });

    return res.status(201).json({ post, message: "loaded successfuly" });
  } catch (err) {
    next(err);
  }
};

export default { createPost, viewAllPosts, viewUserPost, viewBySlug };
