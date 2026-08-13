import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe-server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { invoiceId, projectId, clientId, amount, currency, description, provider } = body;

    // Input Validation
    if (!invoiceId || typeof invoiceId !== 'string') {
      return NextResponse.json({ error: 'Invalid or missing invoiceId' }, { status: 400 });
    }
    if (typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount. Must be a positive number.' }, { status: 400 });
    }

    // Check if Stripe is configured
    if (!stripe || provider !== 'stripe') {
      return NextResponse.json({ 
        isDemoMode: true, 
        message: 'Stripe keys not configured or non-Stripe provider selected. Proceeding in Demo Mode.' 
      });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency || 'USD',
            product_data: {
              name: description || `Invoice ${invoiceId}`,
            },
            unit_amount: Math.round(amount * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/dashboard?payment_status=success&invoice_id=${invoiceId}`,
      cancel_url: `${appUrl}/dashboard?payment_status=cancelled&invoice_id=${invoiceId}`,
      metadata: {
        invoiceId,
        projectId,
        clientId
      },
    });

    return NextResponse.json({ checkoutUrl: session.url });
  } catch (err: any) {
    console.error('Stripe checkout error:', err);
    return NextResponse.json(
      { error: 'Failed to create checkout session', message: err.message },
      { status: 500 }
    );
  }
}
