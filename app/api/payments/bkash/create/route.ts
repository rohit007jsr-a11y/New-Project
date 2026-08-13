import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createBkashPayment } from '@/lib/payments/bkash';

const bodySchema = z.object({
  orderId: z.string().min(1),
  amount: z.number().positive(),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());

    const expectedAmount = body.amount;

    const payment = await createBkashPayment({
      amount: expectedAmount,
      invoiceNumber: body.orderId,
    });

    return NextResponse.json(payment);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Payment creation failed';

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
