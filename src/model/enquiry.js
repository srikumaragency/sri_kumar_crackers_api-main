module.exports = (sequelize, type) =>
  sequelize.define(
    "enquiry",
    {
      enquiryId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      name: {
        field: "name",
        type: type.STRING,
      },
      phone: {
        field: "phone",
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
      tableName: "enquiry",
      underscored: true,
    }
  );
