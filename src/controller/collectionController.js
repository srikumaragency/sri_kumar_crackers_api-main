const { collectionService } = require('../service');

const getStates = async (req, res) => {
  try {
    const stateResults = await collectionService.getStates();
    return res.status(200).send({ states: stateResults });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};

const getDistrict = async (req, res) => {
  try {
    const { state } = req.query;
    const districtResults = await collectionService.getDistrict(state);
    return res.status(200).send({ districts: districtResults });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};

const getCollectionDetails = async (req, res) => {
  try {
    const { district } = req.query;
    const collectionResults = await collectionService.getCollectionDetails(
      district
    );
    return res.status(200).send({ collectionPoint: collectionResults });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};

module.exports = { getStates, getDistrict, getCollectionDetails };
