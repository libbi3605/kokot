'use server';

import Stripe from 'stripe';
import { z } from 'zod';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

const createPaymentIntentSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().length(3),
});

export async function createPaymentIntent(
  input: z.infer<typeof createPaymentIntentSchema>
) {
  try {
    const { amount, currency } = createPaymentIntentSchema.parse(input);

    // Stripe expects amount in cents
    const amountInCents = Math.round(amount * 100);
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: currency.toLowerCase(),
      automatic_payment_methods: {
        enabled: true,
      },
    });

    if (!paymentIntent.client_secret) {
      throw new Error('Failed to create payment intent.');
    }

    return {
      clientSecret: paymentIntent.client_secret,
    };
  } catch (error) {
    console.error('Error creating PaymentIntent:', error);
    if (error instanceof z.ZodError) {
        return { error: 'Invalid input.', details: error.errors };
    }
    return { error: 'Could not create payment intent.' };
  }
}
