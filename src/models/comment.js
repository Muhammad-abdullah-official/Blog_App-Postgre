import { DataTypes } from "sequelize";

export default (sequelize) => {
  const comment = sequelize.define(
    "comment",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      tableName: "comments",
      timestamps: true,
    }
  );
  comment.associate = (models) => {
    comment.belongsTo(models.user, { foreignKey: "authorId", as: "author" });
    comment.belongsTo(models.post, { foreignKey: "postId", as: "post" });
  };
  return comment;
};
