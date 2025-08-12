module.exports = (sequelize, type) =>
  sequelize.define(
    "product",
    {
      productMasterId: {
        type: type.INTEGER,
        primaryKey: true,
        field: "id",
        autoIncrement: true,
      },
      productName: {
        field: "name",
        type: type.STRING,
      },
      code: type.INTEGER,
      price: type.FLOAT,
      videoUrl: {
        field: "video_url",
        type: type.STRING,
      },
      image: type.STRING,
      packingType: {
        field: "packing_type",
        type: type.STRING,
      },
      productCategoryMasterId: {
        field: "product_category_master_id",
        type: type.INTEGER,
      },
      isLimitApplicable: {
        field: "is_limit_applicable",
        type: type.BOOLEAN,
      },
      updatedAt: {
        field: "updated_at",
        type: type.DATE,
      },
      createdAt: {
        field: "created_at",
        type: type.DATE,
      },
      isOutOfStock: {
        field: "is_out_of_stock",
        type: type.BOOLEAN,
      },
    },
    {
      freezeTableName: true,
      tableName: "product_master",
      underscored: true,
    }
  );  
