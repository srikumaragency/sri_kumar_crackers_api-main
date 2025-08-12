const express = require("express");
const { estimateController } = require("../../controller");
const { verifyUser } = require("../../middleware");

const router = express.Router();

router.get("/", verifyUser, estimateController.getAllEnquiry);

module.exports = router;
