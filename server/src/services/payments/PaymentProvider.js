/**
 * @typedef {Object} ChargeResult
 * @property {boolean} success
 * @property {string} transactionId
 * @property {any} raw
 *
 * @typedef {Object} PaymentProvider
 * @property {(params: {orderId: number, amount: number, method?: string}) => Promise<ChargeResult>} charge
 * @property {(transactionId: string) => Promise<{refunded: boolean}>} refund
 */

module.exports = {};
