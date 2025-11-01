import Stripe from 'stripe';

const key = process.env.PAYMENT_GATEWAYAPI_KEY ?? 'sk_test_dummy';
const stripe = new Stripe(key, { apiVersion: '2025-10-29.clover' });

export class PaymentService {
  async createPaymentIntent(
    amountCents: number,
    currency = 'usd'
  ): Promise<{ id: string; clientSecret?: string }> {
    const intent = await stripe.paymentIntents.create({
      amount: amountCents,
      currency,
      payment_method_types: ['card'],
    });
    return { id: intent.id, clientSecret: intent.client_secret ?? undefined };
  }
}
