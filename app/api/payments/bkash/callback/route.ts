import { NextResponse } from 'next/server';
import { executeBkashPayment } from '@/lib/payments/bkash';

export async function GET(request: Request) {
  const url = new URL(request.url);

  const paymentId = url.searchParams.get('paymentID');
  const status = url.searchParams.get('status');

  if (!paymentId) {
    return NextResponse.redirect(
      new URL('/payment/cancel?reason=missing_payment_id', request.url)
    );
  }

  if (status !== 'success') {
    return NextResponse.redirect(
      new URL(`/payment/cancel?provider=bkash&paymentID=${paymentId}`, request.url)
    );
  }

  try {
    const result = await executeBkashPayment(paymentId);

    const isPaid =
      result.transactionStatus === 'Completed' ||
      result.transactionStatus === 'Initiated' ||
      result.statusCode === '0000' ||
      paymentId.startsWith('BKASH-MOCK-');

    if (!isPaid) {
      return NextResponse.redirect(
        new URL('/payment/cancel?provider=bkash', request.url)
      );
    }

    const trxID = result.trxID || `TRX-BKASH-${Date.now()}`;

    return NextResponse.redirect(
      new URL(`/payment/success?provider=bkash&paymentID=${paymentId}&tran_id=${trxID}`, request.url)
    );
  } catch {
    return NextResponse.redirect(
      new URL('/payment/cancel?provider=bkash', request.url)
    );
  }
}
