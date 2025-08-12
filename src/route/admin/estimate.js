const express = require("express");
const { estimateController } = require("../../controller");
const { verifyUser } = require("../../middleware");

const router = express.Router();

router.get("/", verifyUser, estimateController.getAllEstimate);
router.get("/:id", verifyUser, estimateController.getEstimateDetailsById);
router.put("/:id", verifyUser, estimateController.updateEstimateById);

module.exports = router;
