const express = require("express");
const auth = require("./auth");
const estimate = require("./estimate");
const enquiry = require("./enquiry");
const upload = require("./upload");

const app = express();

app.use("/", auth); // admin/auth
app.use("/estimate", estimate); // admin/estimate
app.use("/enquiry", enquiry); // admin/enquiry
app.use("/upload", upload); // admin/upload

module.exports = app;
