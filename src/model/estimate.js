module.exports = (sequelize, type) =>
  sequelize.define(
    'estimate',
    {
      estimateId: {
        type: type.INTEGER,
        primaryKey: true,
        field: 'id',
        autoIncrement: true,
      },
      name: {
        field: 'name',
        type: type.STRING,
      },
      email: type.STRING,
      phone: type.STRING,
      alternatePhone: {
        field: 'alternate_phone',
        type: type.STRING,
      },
      customEstimateId: {
        field: 'custom_estimate_id',
        type: type.STRING,
      },
      address: type.STRING,
      landmark: type.STRING,
      pincode: type.STRING,
      state: type.STRING,
      city: type.STRING,
      pickup: type.STRING,
      packageType: {
        field: 'package_type',
        type: type.STRING,
      },
      deliveryDate: {
        field: 'delivery_date',
        type: type.STRING,
      },
      transportPhone: {
        field: 'transport_phone',
        type: type.STRING,
      },
      totalPrice: {
        field: 'total_price',
        type: type.FLOAT,
      },
      updatedAt: {
        field: 'updated_at',
        type: type.DATE,
      },
      createdAt: {
        field: 'created_at',
        type: type.DATE,
      },
    },
    {
      freezeTableName: true,
      tableName: 'estimate',
      underscored: true,
    }
  );
