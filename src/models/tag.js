import { DataTypes } from "sequelize";

export default (sequelize) => {
  const tag = sequelize.define(
    "tag",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: "tags",
      timestamps: false,
    }
  );
  tag.associate = (models) => {
    tag.belongsToMany(models.post, {
      through: "PostTags",
      as: "posts",
      foreignKey: "tagId",
    });
  };
  return tag;
};
