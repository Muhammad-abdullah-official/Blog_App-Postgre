import { models } from "../models/index.js";
import { boolean } from "boolean";
import slugify from "slugify";

class postService {
  async createPost(data, authorId) {
    const slugifyOptions = {
      replacement: "-", // replace spaces with -
      remove: /[&+$,~%.'":*?<>={}]/g,
      lower: true,
      strict: true,
      trim: true,
    };

    const generateSlug = slugify(data.title, slugifyOptions);

    // create or find tags
    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => t.trim()).filter(Boolean)
      : [];

    const post = await models.post.create({
      title: data.title,
      slug: generateSlug,
      content: data.content,
      public: boolean(data.public),
      authorId,
    });

    // connect tags
    if (tags.length) {
      const tagRecords = await Promise.all(
        tags.map(async (t) => {
          const [tag] = await models.tag.findOrCreate({ where: { name: t } });
          return tag;
        })
      );
      await post.setTags(tagRecords);
    }

    return models.post.findByPk(post.id, {
      include: [
        {
          model: models.user,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: models.tag,
          as: "tag",
          attributes: ["id", "name"],
        },
      ],
    });
  }

  async viewPostByUser(page = 1, perPage = 10, userId) {
    const user = await models.user.find({ where: { userId } });
    if (!user) throw { status: 401, message: "Unauthorized" };

    const offSet = page - 1 * perPage;
    const { rows, count } = models.post.findAndCountAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
      limit: perPage,
      offSet,
      include: [
        { model: models.user, as: "author", attributes: ["id", "name"] },
        { model: models.comment, as: "comment", attributes: ["id", "content"] },
        {
          model: models.post,
          as: "post",
          attributes: ["id", "tit", "content", "slug", "public"],
        },
        { model: models.tag, as: "tags", attributes: ["id", "name"] },
      ],
    });
    return {
      data: rows,
      meta: {
        page,
        perPage,
        total: count,
      },
    };
  }

  async viewPosts({ page = 1, perPage = 10, ispublic = true }) {
    const wherePublic = ispublic ? { public: true } : {};
    const offSet = page - 1 * perPage;

    const { rows, count } = models.post.findAndCountAll({
      wherePublic,
      order: [["createdAt", "DESC"]],
      limit: perPage,
      offSet,
      include: [
        { model: models.user, as: "author", attributes: ["id", "name"] },
        { model: models.tag, as: "tags", attributes: ["id", "name"] },
      ],
    });
    return {
      data: rows,
      meta: {
        page,
        perPage,
        total: count,
      },
    };
  }

  async getBySlug(slug) {
    return models.post.findOne({
      where: { slug },
      include: [
        { model: models.user, as: "author", attributes: ["id", "name"] },
        {
          model: models.tag,
          as: "tags",
          attributes: ["id", "name"],
        },
        {
          model: models.comment,
          as: "comments",
          include: [
            { model: models.user, as: "user", attributes: ["id", "name"] },
          ],
        },
      ],
    });
  }
}

export { postService };
