require("dotenv").config();
const cors = require("cors");
const bodyparser = require("body-parser");
const path = require("path");
const fs = require("fs");

const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use(bodyparser.json({ limit: "50mb" }));
app.use(bodyparser.urlencoded({ limit: "50mb", extended: true }));

/* app.get("/", (req, res) => {
  res.send("Hello World!");
}); */

const clientRoutes = require("./route/client");
const adminRoutes = require("./route/admin");

const { createEnquiry } = require("./service/productService");

/* app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
}); 
 */

/** Price list file */

// http://localhost:3000/api/pricelist?name=&phone=4673647365

app.use(
  "/api/pricelist",
  (req, res, next) => {
    const { name, phone } = req.query;
    createEnquiry(name, phone);
    next();
  },
  async (req, res) => {
    try {
      // Serve latest price list from local storage
      const files = fs
        .readdirSync(path.resolve(__dirname, "../public/files/pricelist"))
        .filter((f) => f.toLowerCase().endsWith(".pdf"));
      if (files.length > 0) {
        const filePath = path.resolve(
          __dirname,
          "../public/files/pricelist",
          files[0]
        );
        return res.sendFile(filePath);
      }
      return res.sendStatus(404);
    } catch (error) {
      return res.sendStatus(400);
    }
  }
);

// Serve local product images from ../public/asset/gallery and fallback assets
app.use("/api/image/", express.static(path.resolve(__dirname, "../public/asset")));

// Serve price list and estimate PDFs from ../public/files
const filesRoot = path.resolve(__dirname, "../public/files");
if (!fs.existsSync(filesRoot)) {
  fs.mkdirSync(filesRoot, { recursive: true });
}
const priceListDir = path.join(filesRoot, "pricelist");
const estimatesDir = path.join(filesRoot, "estimates");
[priceListDir, estimatesDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

app.use("/api/files/pricelist", express.static(priceListDir));
app.use("/api/files/estimates", express.static(estimatesDir));

app.use("/api/admin", adminRoutes);
app.use("/api/", clientRoutes);

app.use(express.static(path.resolve(__dirname, "../public/html")));

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../public", "html", "index.html"));
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
