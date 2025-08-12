const express = require("express");
const { estimateController } = require("../../controller");

const router = express.Router();

router.post("/", estimateController.createEstimate);

module.exports = router;
