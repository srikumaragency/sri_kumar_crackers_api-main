module.exports = (sequelize, type) =>
  sequelize.define(
    "estimateItem",
    {
      estimateItemsId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      estimateId: {
        field: "estimate_id",
        type: type.INTEGER,
      },
      productMasterId: {
        field: "product_master_id",
        type: type.INTEGER,
      },
      quantity: type.INTEGER,
      price: type.FLOAT,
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
      tableName: "estimate_items",
      underscored: true,
    }
  );
