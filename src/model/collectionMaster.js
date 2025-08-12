module.exports = (sequelize, type) =>
  sequelize.define(
    'collectionMaster',
    {
      state: {
        field: 'state',
        type: type.STRING,
      },
      district: {
        field: 'district',
        type: type.STRING,
      },
      collectionpoint: {
        field: 'collectionpoint',
        type: type.STRING,
      },
      address: {
        field: 'address',
        type: type.STRING,
      },
      phone: {
        field: 'phone',
        type: type.STRING,
      },
      mobile: {
        field: 'mobile',
        type: type.STRING,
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
      tableName: 'collection_master',
      underscored: true,
    }
  );
