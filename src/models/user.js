import { DataTypes } from "sequelize";

export default (sequelize) => {
  const user = sequelize.define(
    "user",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "users",
      timestamps: true,
    }
  );
  user.associate = (models) => {
    user.hasMany(models.post, { foreignKey: "authorId", as: "posts" });
    user.hasMany(models.comment, { foreignKey: "authorId", as: "comments" });
  };
  return user;
};
