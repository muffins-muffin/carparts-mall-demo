const prisma = require('../prismaClient');
const paymentProvider = require('./payments');
const { sendOrderConfirmationEmail } = require('./emailService');
const ApiError = require('../utils/ApiError');

async function checkout(userId, { shippingName, shippingPhone, shippingAddr }) {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: { items: { include: { product: true } } },
  });

  if (!cart || cart.items.length === 0) throw new ApiError(400, 'Cart is empty');

  for (const item of cart.items) {
    if (!item.product.isActive) throw new ApiError(400, `${item.product.name} is no longer available`);
    if (item.product.stock < item.quantity) throw new ApiError(400, `Not enough stock for ${item.product.name}`);
  }

  const totalAmount = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Reserve stock atomically before charging, so two concurrent checkouts can't both
  // pass the read-only check above and oversell the last units of the same product.
  await prisma.$transaction(async (tx) => {
    for (const item of cart.items) {
      const result = await tx.product.updateMany({
        where: { id: item.productId, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (result.count === 0) throw new ApiError(400, `Not enough stock for ${item.product.name}`);
    }
  });

  const order = await prisma.order.create({
    data: {
      userId,
      totalAmount,
      shippingName,
      shippingPhone,
      shippingAddr,
      status: 'pending',
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
      },
    },
  });

  const chargeResult = await paymentProvider.charge({ orderId: order.id, amount: totalAmount });

  const paymentData = {
    orderId: order.id,
    provider: 'mock',
    status: chargeResult.success ? 'succeeded' : 'failed',
    amount: totalAmount,
    transactionId: chargeResult.transactionId || null,
    raw: JSON.stringify(chargeResult.raw ?? {}),
  };

  if (chargeResult.success) {
    // The cart is only cleared once payment actually succeeds, so a failed
    // charge leaves it intact for the user to retry.
    await prisma.$transaction([
      prisma.cartItem.deleteMany({ where: { cartId: cart.id } }),
      prisma.order.update({ where: { id: order.id }, data: { status: 'paid' } }),
      prisma.payment.create({ data: paymentData }),
    ]);
  } else {
    // Release the stock reserved above since the charge didn't go through.
    await prisma.$transaction([
      ...cart.items.map((item) =>
        prisma.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        })
      ),
      prisma.order.update({ where: { id: order.id }, data: { status: 'failed' } }),
      prisma.payment.create({ data: paymentData }),
    ]);
  }

  const fullOrder = await getOrderById(order.id, userId);
  if (chargeResult.success) await sendOrderConfirmationEmail(fullOrder);
  return fullOrder;
}

async function getOrderById(orderId, userId, isAdmin = false) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } }, payment: true, user: true },
  });
  if (!order) throw new ApiError(404, 'Order not found');
  if (!isAdmin && order.userId !== userId) throw new ApiError(403, 'Forbidden');
  return order;
}

async function listOrdersForUser(userId) {
  return prisma.order.findMany({
    where: { userId },
    include: { items: { include: { product: true } }, payment: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function listAllOrders(status) {
  return prisma.order.findMany({
    where: status ? { status } : undefined,
    include: { items: { include: { product: true } }, payment: true, user: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function updateOrderStatus(orderId, status) {
  const allowed = ['pending', 'paid', 'failed', 'shipped', 'cancelled'];
  if (!allowed.includes(status)) throw new ApiError(400, `status must be one of ${allowed.join(', ')}`);
  return prisma.order.update({ where: { id: orderId }, data: { status } });
}

module.exports = { checkout, getOrderById, listOrdersForUser, listAllOrders, updateOrderStatus };
