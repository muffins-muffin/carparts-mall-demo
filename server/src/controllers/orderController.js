const orderService = require('../services/orderService');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

const checkout = asyncHandler(async (req, res) => {
  const { shippingName, shippingPhone, shippingAddr } = req.body;
  if (!shippingName || !shippingPhone || !shippingAddr) {
    throw new ApiError(400, 'shippingName, shippingPhone, and shippingAddr are required');
  }
  const order = await orderService.checkout(req.user.id, { shippingName, shippingPhone, shippingAddr });
  res.status(201).json({ order });
});

const list = asyncHandler(async (req, res) => {
  const orders = await orderService.listOrdersForUser(req.user.id);
  res.json({ orders });
});

const getById = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const order = await orderService.getOrderById(id, req.user.id, req.user.role === 'admin');
  res.json({ order });
});

module.exports = { checkout, list, getById };
