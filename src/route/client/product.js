const express = require("express");
const { productController } = require("../../controller");

const router = express.Router();

router.get("/", productController.getProducts);
router.get("/image/:name", productController.getImage);
router.get("/estimatePdf/:name", productController.estimatePdf);

module.exports = router;
