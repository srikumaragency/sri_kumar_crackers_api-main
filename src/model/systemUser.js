module.exports = (sequelize, type) =>
  sequelize.define(
    "systemUser",
    {
      systemUserId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      name: {
        field: "name",
        type: type.STRING,
      },
      email: {
        field: "email",
        type: type.STRING,
      },
      username: {
        field: "username",
        type: type.STRING,
      },
      password: {
        field: "password",
        type: type.STRING,
      },
      updatedAt: {
        field: "updated_at",
        type: type.DATE,
      },
      createdAt: {
        field: "created_at",
        type: type.DATE,
      },
    },
    {
      freezeTableName: true,
      tableName: "system_user",
      underscored: true,
    }
  );
