const express = require('express');
const product = require('./product');
const estimate = require('./estimate');
const collection = require('./collection');
const files = require('./files');
const images = require('./images');

const app = express();

app.use('/product', product);
app.use('/estimate', estimate);
app.use('/collection', collection);
app.use('/files', files);
app.use('/image', images);

module.exports = app;
