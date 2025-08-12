const { Sequelize } = require('sequelize');
const sequelizeObj = require('../config/DB');

const productCategoryMasterModel = require('./productCategoryMaster');
const productMasterModel = require('./productMaster');
const estimateModel = require('./estimate');
const estimateItemsModel = require('./estimateItems');
const enquiryModel = require('./enquiry');
const discountMasterModel = require('./discountMaster');
const collectionMasterModel = require('./collectionMaster');

const systemUserModel = require('./systemUser');

const ProductCategoryMaster = productCategoryMasterModel(
  sequelizeObj,
  Sequelize
);
const ProductMaster = productMasterModel(sequelizeObj, Sequelize);

const Estimate = estimateModel(sequelizeObj, Sequelize);

const EstimateItems = estimateItemsModel(sequelizeObj, Sequelize);

const Enquiry = enquiryModel(sequelizeObj, Sequelize);
const DiscountMaster = discountMasterModel(sequelizeObj, Sequelize);

const SystemUser = systemUserModel(sequelizeObj, Sequelize);

const CollectionMaster = collectionMasterModel(sequelizeObj, Sequelize);

/**Relationships */

ProductCategoryMaster.hasMany(ProductMaster, {
  foreignKey: 'productCategoryMasterId',
  sourceKey: 'productCategoryMasterId',
});

ProductMaster.belongsTo(ProductCategoryMaster, {
  foreignKey: 'productCategoryMasterId',
  sourceKey: 'productCategoryMasterId',
});

Estimate.hasMany(EstimateItems, {
  foreignKey: 'estimateId',
  sourceKey: 'estimateId',
});

EstimateItems.hasOne(ProductMaster, {
  foreignKey: 'productMasterId',
  sourceKey: 'productMasterId',
});

module.exports = {
  sequelizeObj,
  ProductCategoryMaster,
  ProductMaster,
  Estimate,
  EstimateItems,
  Enquiry,
  DiscountMaster,
  SystemUser,
  CollectionMaster,
};
