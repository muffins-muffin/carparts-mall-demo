const cartService = require('../services/cartService');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user.id);
  res.json({ cart });
});

const addItem = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  if (!productId) throw new ApiError(400, 'productId is required');
  const cart = await cartService.addItem(req.user.id, parseInt(productId, 10), parseInt(quantity, 10));
  res.json({ cart });
});

const updateItem = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const { quantity } = req.body;
  if (quantity == null) throw new ApiError(400, 'quantity is required');
  const cart = await cartService.updateItem(req.user.id, productId, parseInt(quantity, 10));
  res.json({ cart });
});

const removeItem = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const cart = await cartService.removeItem(req.user.id, productId);
  res.json({ cart });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await cartService.clearCart(req.user.id);
  res.json({ cart });
});

module.exports = { getCart, addItem, updateItem, removeItem, clearCart };
