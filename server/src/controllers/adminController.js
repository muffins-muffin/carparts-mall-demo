const orderService = require('../services/orderService');
const asyncHandler = require('../utils/asyncHandler');

const listOrders = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const orders = await orderService.listAllOrders(status);
  res.json({ orders });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { status } = req.body;
  const order = await orderService.updateOrderStatus(id, status);
  res.json({ order });
});

module.exports = { listOrders, updateOrderStatus };
