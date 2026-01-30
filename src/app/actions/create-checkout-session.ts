'use server';

import Stripe from 'stripe';
import { z } from 'zod';
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

const createCheckoutSessionSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().length(3),
  name: z.string(),
});

export async function createCheckoutSession(
  input: z.infer<typeof createCheckoutSessionSchema>
) {
  const headersList = headers();
  const origin = headersList.get('origin');

  try {
    const { amount, currency, name } = createCheckoutSessionSchema.parse(input);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: name,
              images: [], // Can add an image here later if needed
            },
            unit_amount: Math.round(amount * 100), // amount in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/merch/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/merch`,
    });

    if (!session.url) {
      throw new Error('Failed to create checkout session.');
    }

    return {
      url: session.url,
    };
  } catch (error) {
    console.error('Error creating Checkout Session:', error);
    if (error instanceof z.ZodError) {
      return { error: 'Invalid input.', details: error.errors };
    }
    return { error: 'Could not create checkout session.' };
  }
}
