import { DataTypes } from "sequelize";

export default (sequelize) => {
  const post = sequelize.define(
    "post",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: { type: DataTypes.STRING, allowNull: false, unique: true },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      public: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "posts",
      timestamps: true,
    }
  );
  post.associate = (models) => {
    post.belongsTo(models.user, { foreignKey: "authorId", as: "author" });
    post.hasMany(models.comment, { foreignKey: "postId", as: "comment" });
    post.belongsToMany(models.tag, {
      through: "PostTags",
      as: "tags",
      foreignKey: "postId",
    });
  };
  return post;
};
