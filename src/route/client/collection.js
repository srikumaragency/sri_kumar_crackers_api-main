const express = require('express');
const { collectionController } = require('../../controller');

const router = express.Router();

router.get('/state', collectionController.getStates);
router.get('/district', collectionController.getDistrict);
router.get('/collectionpoint', collectionController.getCollectionDetails);

module.exports = router;
