const { CollectionMaster } = require('../model');
const { Sequelize } = require('sequelize');

const getStates = () =>
  CollectionMaster.findAll({
    attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('state')), 'state']],
  });

const getDistrict = (state) =>
  CollectionMaster.findAll({
    attributes: [
      [Sequelize.fn('DISTINCT', Sequelize.col('district')), 'district'],
    ],
    where: { state },
  });

const getCollectionDetails = (district) =>
  CollectionMaster.findAll({
    attributes: ['collectionpoint', 'address', 'phone'],
    where: { district },
  });

module.exports = { getStates, getDistrict, getCollectionDetails };
