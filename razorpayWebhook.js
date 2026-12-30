const Order = require("./backend/models/Order");

async function handleRazorpayWebhook(req, res) {
  try {
    const event = req.body.event;

    if (event !== "order.paid") {
      return res.status(200).json({ received: true });
    }

    const payment = req.body.payload.payment.entity;
    const razorpayOrder = req.body.payload.order.entity;
    const orderId = razorpayOrder.notes && razorpayOrder.notes.orderId;
    const amountInRupees = payment.amount / 100;

    await Order.findByIdAndUpdate(orderId, {
      paymentStatus: "paid",
      status: "confirmed",
      paidAmount: amountInRupees,
      razorpayPaymentId: payment.id,
      razorpayOrderId: payment.order_id,
      paidAt: new Date(),
    });

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook handling failed", error);
    return res.status(500).json({ error: "Webhook handling failed" });
  }
}

module.exports = { handleRazorpayWebhook };
