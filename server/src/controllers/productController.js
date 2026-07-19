const prisma = require('../prismaClient');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

const list = asyncHandler(async (req, res) => {
  const { category, search, page = '1', limit = '12' } = req.query;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 12));

  const categoryIds = category
    ? String(category)
        .split(',')
        .map((v) => parseInt(v, 10))
        .filter((v) => !Number.isNaN(v))
    : [];

  const where = {
    isActive: true,
    ...(categoryIds.length ? { categoryId: { in: categoryIds } } : {}),
    ...(search ? { name: { contains: search } } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
    }),
    prisma.product.count({ where }),
  ]);

  res.json({ items, total, page: pageNum, limit: limitNum });
});

const getById = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = await prisma.product.findUnique({ where: { id }, include: { category: true } });
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ product });
});

const create = asyncHandler(async (req, res) => {
  const { name, description, price, stock, imageUrl, categoryId } = req.body;
  if (!name || !description || price == null) {
    throw new ApiError(400, 'name, description, and price are required');
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseInt(price, 10),
      stock: stock != null ? parseInt(stock, 10) : 0,
      imageUrl: imageUrl || null,
      categoryId: categoryId != null ? parseInt(categoryId, 10) : null,
    },
  });
  res.status(201).json({ product });
});

const update = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, description, price, stock, imageUrl, categoryId, isActive } = req.body;

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(name !== undefined ? { name } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(price !== undefined ? { price: parseInt(price, 10) } : {}),
      ...(stock !== undefined ? { stock: parseInt(stock, 10) } : {}),
      ...(imageUrl !== undefined ? { imageUrl } : {}),
      ...(categoryId !== undefined ? { categoryId: categoryId != null ? parseInt(categoryId, 10) : null } : {}),
      ...(isActive !== undefined ? { isActive } : {}),
    },
  });
  res.json({ product });
});

const remove = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  await prisma.product.update({ where: { id }, data: { isActive: false } });
  res.status(204).send();
});

module.exports = { list, getById, create, update, remove };
