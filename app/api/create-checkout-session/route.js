import Stripe from "stripe";

// Simple Stripe Checkout integration — good for collecting a deposit or
// full payment via a link/button. For itemized, multi-line invoices with
// net-30 terms, PDF delivery, and reminders, use Stripe's own Invoicing
// product from the Stripe Dashboard directly — that's a few clicks with
// zero code, and a better fit than building a custom invoicing UI here.
export async function POST(request) {
  const apiKey = process.env.STRIPE_SECRET_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "STRIPE_SECRET_KEY is not configured on this deployment" },
      { status: 500 }
    );
  }

  const stripe = new Stripe(apiKey);
  const { serviceName, amountUsd, customerEmail } = await request.json();

  if (!serviceName || !amountUsd) {
    return Response.json({ error: "Missing serviceName or amountUsd" }, { status: 400 });
  }

  const origin = request.headers.get("origin");

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: customerEmail || undefined,
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: Math.round(Number(amountUsd) * 100),
          product_data: { name: serviceName },
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/contact?paid=1`,
    cancel_url: `${origin}/services`,
  });

  return Response.json({ url: session.url });
}
