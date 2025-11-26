import authController from "../controllers/authController.js";
import commentController from "../controllers/commentController.js";
import postController from "../controllers/postController.js";
import express from "express";
import { authMiddleware } from "../middlewares/authmiddleware.js";

const router = express.Router();

// registration
router.post("/auth/registeruser", authController.registerUser);
router.post("/auth/loginuser", authController.loginUser);

// post
router.post("/post/uploadpost", authMiddleware, postController.createPost);
router.get("/post/viewuserpost", authMiddleware, postController.viewAllPosts);
router.get("/post/viewallposts", authMiddleware, postController.viewUserPost);
router.get("/post/viewbyslug:slug", authMiddleware, postController.viewBySlug);

// comment

router.post(
  "/comment/addcomment",
  authMiddleware,
  commentController.createCommentsController
);
router.get(
  "/comment/viewpostcomments:postId",
  authMiddleware,
  commentController.viewCommentsOnPost
);

export default router;
