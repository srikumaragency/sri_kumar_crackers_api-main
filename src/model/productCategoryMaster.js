module.exports = (sequelize, type) =>
  sequelize.define(
    "productCategory",
    {
      productCategoryMasterId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      categorySerial: {
        field: "category_serial",
        type: type.INTEGER,
      },
      name: {
        field: "name",
        type: type.STRING,
      },
      shortName: {
        field: "short_name",
        type: type.STRING,
      },
      isDiscountApplicable: {
        type: type.BOOLEAN,
        field: "is_discount_applicable",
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
      tableName: "product_category_master",
      underscored: true,
    }
  );
