import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe-server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import Stripe from 'stripe';

export async function POST(req: Request) {
  if (!stripe) {
    return new NextResponse('Stripe not configured', { status: 500 });
  }

  const payload = await req.text();
  const signature = req.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return new NextResponse('Missing signature or webhook secret', { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    
    const invoiceId = session.metadata?.invoiceId;
    const projectId = session.metadata?.projectId;
    const clientId = session.metadata?.clientId;
    
    if (invoiceId) {
      if (supabaseAdmin) {
        try {
          // Update invoice status
          const { error: invError } = await supabaseAdmin
            .from('invoices')
            .update({ status: 'paid' })
            .eq('id', invoiceId);
            
          if (invError) console.error('Error updating invoice:', invError);

          // Add to payments table
          if (!invError) {
            const { error: payError } = await supabaseAdmin
              .from('payments')
              .insert([{
                invoice_id: invoiceId,
                project_id: projectId,
                client_id: clientId,
                amount: (session.amount_total || 0) / 100,
                currency: session.currency?.toUpperCase() || 'USD',
                provider: 'stripe',
                checkout_session_id: session.id,
                payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : undefined,
                status: 'succeeded'
              }]);
              
            if (payError) console.error('Error recording payment:', payError);
          }
        } catch (e) {
          console.error('Database update failed:', e);
        }
      }
    }
  }

  return new NextResponse('Webhook received', { status: 200 });
}
