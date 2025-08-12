module.exports = (sequelize, type) =>
  sequelize.define(
    "discountMaster",
    {
      discountMasterId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      percentage: {
        field: "percentage",
        type: type.INTEGER,
      },
    },
    {
      freezeTableName: true,
      tableName: "discount_master",
      underscored: true,
    }
  );
