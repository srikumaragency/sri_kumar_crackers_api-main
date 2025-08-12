const express = require("express");
const { authController } = require("../../controller");

const router = express.Router();

router.post("/login", authController.login);
router.get("/refreshToken", authController.refreshToken);

module.exports = router;
