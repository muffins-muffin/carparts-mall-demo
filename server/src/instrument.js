const Sentry = require('@sentry/node');
const { sentryDsn } = require('./config/env');

if (sentryDsn) {
  Sentry.init({ dsn: sentryDsn, tracesSampleRate: 0.1 });
  console.log('[sentry] error monitoring enabled');
} else {
  console.log('[sentry] SENTRY_DSN not set — error monitoring disabled');
}

module.exports = Sentry;
