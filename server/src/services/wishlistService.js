const prisma = require('../prismaClient');
const ApiError = require('../utils/ApiError');

async function listWishlist(userId) {
  return prisma.wishlistItem.findMany({
    where: { userId },
    include: { product: { include: { category: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

async function addWishlistItem(userId, productId) {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new ApiError(404, 'Product not found');

  await prisma.wishlistItem.upsert({
    where: { userId_productId: { userId, productId } },
    update: {},
    create: { userId, productId },
  });

  return listWishlist(userId);
}

async function removeWishlistItem(userId, productId) {
  await prisma.wishlistItem.deleteMany({ where: { userId, productId } });
  return listWishlist(userId);
}

module.exports = { listWishlist, addWishlistItem, removeWishlistItem };
