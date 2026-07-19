/** @type {import('./PaymentProvider').PaymentProvider} */
module.exports = {
  async charge({ orderId, amount }) {
    if (amount <= 0) {
      return { success: false, transactionId: '', raw: { reason: 'invalid amount' } };
    }
    return {
      success: true,
      transactionId: `MOCK-${Date.now()}-${orderId}`,
      raw: { simulated: true, amount },
    };
  },

  async refund(transactionId) {
    return { refunded: Boolean(transactionId) };
  },
};
