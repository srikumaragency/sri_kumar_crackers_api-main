const { estimateService } = require('../service');

const createEstimate = async (req, res) => {
  console.log(JSON.stringify(req.body));
  const {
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
  } = req.body;

  if (!name || !phone || totalPrice <= 0 || !Array.isArray(order)) {
    return res.status(400).json({ msg: 'All the required fields are needed' });
  }

  try {
    const result = await estimateService.createEstimate({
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
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).send(error);
  }
};

const getAllEstimate = async (req, res) => {
  try {
    const date = req.query.date;
    const result = await estimateService.getEstimates(date);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).send(error);
  }
};

const getEstimateDetailsById = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await estimateService.estimateDeatilsById(id);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).send(error);
  }
};

const updateEstimateById = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      /*       name,
      email,
      phone,
      alternatePhone,
      address,
      landmark,
      pincode, */
      totalPrice,
      order,
      /*    state,
      city, */
    } = req.body;

    if (totalPrice <= 0 || !Array.isArray(order)) {
      return res
        .status(400)
        .json({ msg: 'All the required fields are needed' });
    }

    const result = await estimateService.updateEstimateById({
      totalPrice,
      order,
      estimateId: id,
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).send(error);
  }
};

const getAllEnquiry = async (req, res) => {
  try {
    const date = req.query.date;
    const result = await estimateService.getEnquiry(date);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).send(error);
  }
};

module.exports = {
  createEstimate,
  getAllEstimate,
  getEstimateDetailsById,
  updateEstimateById,
  getAllEnquiry,
};
