const wishlistService = require('../services/wishlistService');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

const list = asyncHandler(async (req, res) => {
  const items = await wishlistService.listWishlist(req.user.id);
  res.json({ items });
});

const addItem = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  if (!productId) throw new ApiError(400, 'productId is required');
  const items = await wishlistService.addWishlistItem(req.user.id, parseInt(productId, 10));
  res.json({ items });
});

const removeItem = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const items = await wishlistService.removeWishlistItem(req.user.id, productId);
  res.json({ items });
});

module.exports = { list, addItem, removeItem };
