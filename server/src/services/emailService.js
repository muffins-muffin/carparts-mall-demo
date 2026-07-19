const { Resend } = require('resend');
const { resendApiKey, emailFrom } = require('../config/env');

const resend = resendApiKey ? new Resend(resendApiKey) : null;

const formatPrice = (amount) => `${amount.toLocaleString('ko-KR')}원`;

async function sendOrderConfirmationEmail(order) {
  if (!resend) {
    console.log(`[email] RESEND_API_KEY not set — skipping order confirmation for order #${order.id}`);
    return;
  }

  const itemsHtml = order.items
    .map((item) => `<li>${item.product.name} x ${item.quantity} — ${formatPrice(item.price * item.quantity)}</li>`)
    .join('');

  try {
    await resend.emails.send({
      from: emailFrom,
      to: order.user.email,
      subject: `[카파츠몰] 주문이 완료되었습니다 (#${order.id})`,
      html: `
        <h2>주문해주셔서 감사합니다, ${order.user.name}님</h2>
        <p>주문번호 #${order.id}가 정상 접수되었습니다.</p>
        <ul>${itemsHtml}</ul>
        <p><strong>총 결제금액: ${formatPrice(order.totalAmount)}</strong></p>
        <p>배송지: ${order.shippingAddr} (${order.shippingName}, ${order.shippingPhone})</p>
      `,
    });
  } catch (err) {
    console.error(`[email] Failed to send order confirmation for order #${order.id}:`, err.message);
  }
}

module.exports = { sendOrderConfirmationEmail };
