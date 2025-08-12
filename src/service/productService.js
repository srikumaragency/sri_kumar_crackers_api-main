const _ = require("lodash");

const {
  ProductCategoryMaster,
  ProductMaster,
  Enquiry,
  DiscountMaster,
} = require("../model");
const allProducts = require("./products2.json");

const insertAllProducts = async () => {
  let lastCategory = null;
  let lastCategoryId = null;
  let lastCategoryCode = null;
  let products = allProducts.Sheet1.map((item) => {
    if (item.Category) {
      lastCategory = item.Category;
      lastCategoryId = item.Category_Order;
      lastCategoryCode = item.Category_Code;
    }
    return {
      category: lastCategory,
      categoryName: lastCategory,
      categorySerial: lastCategoryId,
      categoryShortName: lastCategoryCode,
      productName: item.Detail,
      code: item.Serial_No,
      image: item.Image,
      packingType: item?.Piece || null,
      price: item.Rate,
    };
  });
  products = _.groupBy(products, "category");

  // console.log({ products });
  for (const key in products) {
    try {
      const productCategoryMasterObj = {
        name: key,
        shortName: products[key][0].categoryShortName,
        categorySerial: products[key][0].categorySerial,
      };

      const productCategoryDataset = await ProductCategoryMaster.create(
        productCategoryMasterObj
      );

      const productMasterObj = products[key].map((val) => ({
        ...val,
        productCategoryMasterId: productCategoryDataset.productCategoryMasterId,
      }));
      await ProductMaster.bulkCreate(productMasterObj);
      console.log("inserted " + key + " with all products");
    } catch (error) {
      console.log(error);
    }
  }
};

// insertAllProducts();

const getDiscount = async () => {
  try {
    const data = await DiscountMaster.findOne();
    return data?.percentage ?? 50;
  } catch (error) {
    return 50;
  }
};

const getAllProductsWithCategory = async () => {
  try {
    let products = await ProductCategoryMaster.findAll({
      order: [
        ["categorySerial", "ASC"],
        [ProductMaster, "code", "ASC"],
      ],

      include: [
        {
          model: ProductMaster,
        },
      ],
    });
    products = JSON.parse(JSON.stringify(products));
    const DISCOUNT = await getDiscount();

    products.forEach((element) => {
      element.products.forEach((product) => {
        product.price = parseFloat(product.price);
        let discountedPrice = element?.isDiscountApplicable
          ? parseFloat(product.price) -
            (DISCOUNT / 100) * parseFloat(product.price)
          : parseFloat(product.price);

        product.discountedPrice = parseFloat(discountedPrice.toFixed(2));
      });
    });

    return products;
  } catch (error) {
    throw error;
  }
};

const createEnquiry = (name, phone) => {
  return Enquiry.create({ name: name || null, phone: phone || null });
};

module.exports = { getAllProductsWithCategory, createEnquiry };
