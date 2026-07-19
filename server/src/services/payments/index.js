const { paymentProvider } = require('../../config/env');
const mockProvider = require('./MockPaymentProvider');

const providers = {
  mock: mockProvider,
};

module.exports = providers[paymentProvider] || mockProvider;
