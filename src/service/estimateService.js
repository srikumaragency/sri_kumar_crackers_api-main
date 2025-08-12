const {
  ProductMaster,
  Estimate,
  EstimateItems,
  ProductCategoryMaster,
  DiscountMaster,
  Enquiry,
} = require('../model');
const { billTemplate } = require('../util');
const fs = require('fs');
const Handlebars = require('handlebars');
const pdf = require('html-pdf');
const path = require('path');
const moment = require('moment');
const { Op } = require('sequelize');

const getDiscount = async () => {
  try {
    const data = await DiscountMaster.findOne();
    return data?.percentage ?? 50;
  } catch (error) {
    return 50;
  }
};

const checkIsOrderNoExist = async (customEstimateId) => {
  try {
    const count = await Estimate.count({ where: { customEstimateId } });
    return !!count;
  } catch (error) {
    return false;
  }
};

const generateEstimateNumber = async () => {
  const orderNumber = 'ES2' + Math.floor(100000 + Math.random() * 900000);

  const isExist = await checkIsOrderNoExist(orderNumber);
  if (isExist) {
    return generateCouponCode();
  }
  return orderNumber;
};

const calculateTotalPrice = async (orderedItems = [], packageType) => {
  try {
    const allOrderedItemIds = orderedItems.map(
      ({ productMasterId }) => productMasterId
    );

    const products = await ProductMaster.findAll({
      where: {
        productMasterId: allOrderedItemIds,
      },
      include: [
        {
          model: ProductCategoryMaster,
        },
      ],
    });

    const DISCOUNT = await getDiscount();

    const totalPrice = orderedItems.reduce((prevValue, currentValue) => {
      let product = products.find(
        ({ productMasterId }) =>
          productMasterId === currentValue.productMasterId
      );

      let discountedPrice = product?.productCategory.isDiscountApplicable
        ? parseFloat(product.price) -
          (DISCOUNT / 100) * parseFloat(product.price)
        : parseFloat(product.price);

      discountedPrice =
        parseFloat(discountedPrice.toFixed(2)) * currentValue.qty;
        
        return discountedPrice + prevValue;
    }, 0);

    if (packageType === "Extra Cover white sack") {
      return totalPrice + 100;
    } else {
    return totalPrice;
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const generateEstimatePDF = (estimateId) => {
  return new Promise((resolve, reject) => {
    try {
      fs.readFile(billTemplate, async (err, emailHtmlTemplate) => {
        if (err) {
          console.log('readFile error', err);
          return resolve();
        }

        let estimate = await Estimate.findOne({
          where: { customEstimateId: estimateId },
          include: [
            {
              model: EstimateItems,
              include: [
                {
                  model: ProductMaster,
                },
              ],
            },
          ],
        });
        if (!estimate) return resolve();

        estimate = JSON.parse(JSON.stringify(estimate));

        const totalPriceWithoutDiscount = estimate.estimateItems.reduce(
          (prevValue, currentValue) => {
            let product = currentValue.product;

            let price = parseFloat(product.price) * currentValue.quantity;

            return parseFloat(price.toFixed(2)) + prevValue;
          },
          0
        );
        const DISCOUNT = await getDiscount();

        const products = estimate.estimateItems.map((val, index) => {
          let discountedPrice =
            parseFloat(val.product.price) -
            (DISCOUNT / 100) * parseFloat(val.product.price);
          return {
            productName: val.product.productName,
            discountedAmount: discountedPrice.toFixed(2),
            quantity: val.quantity,
            price: val.product.price,
            totalWithoutDiscount: (val.product.price * val.quantity).toFixed(2),
            total: (discountedPrice * val.quantity).toFixed(2),
            number: index + 1,
          };
        });
        const packgingPrice = estimate.packageType === "Extra Cover white sack" ? 100 : 0.0;

        const billObj = {
          invoiceNumber: estimateId,
          datTime: moment(estimate.createdAt).format('MMM DD YYYY'),
          customer: {
            name: estimate.name || '',
            phone: estimate.phone || '',
            address: estimate.address || '',
            landmark: estimate.landmark || '',
            packageType: estimate.packageType || '',
            city: estimate.city || '',
            state: estimate.state || '',
            pickup: estimate.pickup || '',
          },
          totalDiscountedAmount: parseFloat(estimate.totalPrice).toFixed(2),
          products,
          totalAmount: totalPriceWithoutDiscount.toFixed(2),
          //packging price added into totalPrice when creating estimate so here we are subtracting the packaging price
          totalDiscount: (
            totalPriceWithoutDiscount - parseFloat(estimate.totalPrice - packgingPrice)
          ).toFixed(2),
          packagingPrice:packgingPrice,
        };
        const template = Handlebars.compile(emailHtmlTemplate.toString());
        const html = template(billObj);

        const options = {
          format: 'Letter',
        };

        pdf.create(html, options).toBuffer(async (error, buffer) => {
          if (error) {
            console.log('pdf create error', error);
            return resolve();
          }
          try {
            const estimatesDir = path.resolve(__dirname, "../public/files/estimates");
            if (!fs.existsSync(estimatesDir)) {
              fs.mkdirSync(estimatesDir, { recursive: true });
            }
            const filePath = path.join(estimatesDir, `${estimateId}.pdf`);
            fs.writeFileSync(filePath, buffer);
          } catch (e) {
            console.log('pdf write error', e);
          }
          resolve();
        });
      });
    } catch (error) {
      console.log('error', error);
      resolve();
    }
  });
};

const createEstimate = async ({
  name,
  email,
  phone,
  alternatePhone,
  address,
  landmark,
  pincode,
  totalPrice,
  order,
  state,
  city,
  deliveryDate,
  packageType,
  pickup,
  transportPhone,
}) => {
  try {
    const calculatedPrice = await calculateTotalPrice(order, packageType);
    if (
      parseInt(calculatedPrice.toFixed(2)) === parseInt(totalPrice.toFixed(2))
    ) {
      const estimateDataset = await Estimate.create({
        name,
        email,
        phone,
        alternatePhone,
        address,
        landmark,
        pincode,
        totalPrice,
        state,
        city,
        deliveryDate,
        packageType,
        pickup,
        transportPhone,
      });

      const customEstimateId = await generateEstimateNumber();
      await estimateDataset.update({
        customEstimateId: customEstimateId,
      });

      const orderedItems = order.map((val) => ({
        ...val,
        quantity: val.qty,
        estimateId: estimateDataset.estimateId,
      }));

      await EstimateItems.bulkCreate(orderedItems);

      await generateEstimatePDF(customEstimateId);

      return { estimateId: customEstimateId };
    } else {
      throw Error('totalPrice mismatched');
    }
  } catch (error) {
    throw error;
  }
};

const getEstimates = (date) => {
  const where = {};
  if (date) {
    const from = moment(date).format('YYYY-MM-DD 00:00');
    const to = moment(date).format('YYYY-MM-DD 23:59');

    where.createdAt = {
      [Op.between]: [from, to],
    };
  }
  return Estimate.findAll({ where });
};

const estimateDeatilsById = async (estimateId) => {
  try {
    let items = await EstimateItems.findAll({
      where: { estimateId },
      include: [
        {
          model: ProductMaster,
          include: [
            {
              model: ProductCategoryMaster,
            },
          ],
        },
      ],
    });
    items = JSON.parse(JSON.stringify(items));

    const DISCOUNT = await getDiscount();

    items.forEach((product) => {
      product.DISCOUNT_PERCENTAGE = DISCOUNT;
      let discountedPrice = product?.product?.productCategory
        ?.isDiscountApplicable
        ? parseFloat(product?.product?.price) -
          (DISCOUNT / 100) * parseFloat(product?.product?.price)
        : parseFloat(product.price);
      product.product.discountedPrice = parseFloat(discountedPrice.toFixed(2));
    });

    //console.log(items);
    return items;
  } catch (error) {
    throw error;
  }
};

// estimateDeatilsById(79);

const updateEstimateById = async ({ totalPrice, order, estimateId }) => {
  try {
    const estimateDataset = await Estimate.findOne({ where: { estimateId } });
    if (estimateDataset && order.length > 0) {
      await Estimate.update(
        {
          totalPrice,
        },
        { where: { estimateId } }
      );

      const customEstimateId = estimateDataset.customEstimateId;

      await EstimateItems.destroy({
        where: {
          estimateId: estimateId,
        },
      });

      const orderedItems = order.map((val) => ({
        ...val,
        quantity: val.quantity,
        estimateId: estimateDataset.estimateId,
      }));

      await EstimateItems.bulkCreate(orderedItems);

      await generateEstimatePDF(customEstimateId);
      console.log('succeess');
      return { estimateId: customEstimateId };
    } else {
      throw Error('not exist');
    }
  } catch (error) {
    throw error;
  }
};

const getEnquiry = (date) => {
  const where = {};
  if (date) {
    const from = moment(date).format('YYYY-MM-DD 00:00');
    const to = moment(date).format('YYYY-MM-DD 23:59');

    where.createdAt = {
      [Op.between]: [from, to],
    };
  }
  return Enquiry.findAll({ where });
};

const data = {
  name: 'vdssdv',
  email: 'dsdvsdv@hdhd.com',
  phone: '4673673647',
  state: 'Tamil Nadu',
  address: 'wvddsd',
  city: 'wddwdw',
  pincode: '344665',
  totalPrice: 10574,
  estimateId: 79,
  order: [
    {
      code: 2,
      title: '2 3/4" Kuruvi',
      price: '28.00',
      productMasterId: 308,
      image: '2.jpg',
      qty: 5,
      discountedPrice: '7.00',
    },
    {
      code: 5,
      title: 'Krishna',
      price: '108.00',
      productMasterId: 311,
      image: '5.jpg',
      qty: 5,
      discountedPrice: '27.00',
    },
    {
      code: 22,
      title: '200 Flash',
      price: '296.00',
      productMasterId: 328,
      image: '22.jpg',
      qty: 5,
      discountedPrice: '74.00',
    },
    {
      code: 56,
      title: '4" Twinkling Star',
      price: '256.00',
      productMasterId: 363,
      image: '57.jpg',
      qty: 11,
      discountedPrice: '64.00',
    },
    {
      code: 133,
      title: '15 Cm Colour Sparklers',
      price: '184.00',
      productMasterId: 445,
      image: '139.jpg',
      qty: 30,
      discountedPrice: '46.00',
    },
    {
      code: 151,
      title: 'Gift Box 31 Items - Net Rate',
      price: '420.00',
      productMasterId: 424,
      image: '118.jpg',
      qty: 10,
      discountedPrice: '420.00',
    },
    {
      code: 153,
      title: 'Gift Box 51 Items - Net Rate',
      price: '750.00',
      productMasterId: 458,
      image: '152.jpg',
      qty: 5,
      discountedPrice: '750.00',
    },
  ],
};

// updateEstimateById(data);

module.exports = {
  createEstimate,
  getEstimates,
  estimateDeatilsById,
  updateEstimateById,
  getEnquiry,
};
