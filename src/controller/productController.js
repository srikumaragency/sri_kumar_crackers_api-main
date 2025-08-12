const path = require("path");
const fs = require("fs");
const { productService } = require("../service");

const getProducts = async (req, res) => {
  try {
    const result = await productService.getAllProductsWithCategory();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).send();
  }
};

const getImage = async (req, res) => {
  const { name } = req.params;
  try {
    const filePath = path.resolve(__dirname, "../public/asset/gallery", name);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
  } catch (error) {}
  const fallback = path.resolve(__dirname, "../public/asset", "loading.jpeg");
  if (fs.existsSync(fallback)) {
    return res.sendFile(fallback);
  }
  return res.sendStatus(404);
};

const estimatePdf = async (req, res) => {
  const { name } = req.params;
  try {
    const filePath = path.resolve(
      __dirname,
      "../public/files/estimates",
      name
    );
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
  } catch (error) {}
  const fallback = path.resolve(__dirname, "../public/asset", "loading.jpeg");
  if (fs.existsSync(fallback)) {
    return res.sendFile(fallback);
  }
  return res.sendStatus(404);
};

module.exports = { getProducts, getImage, estimatePdf };
