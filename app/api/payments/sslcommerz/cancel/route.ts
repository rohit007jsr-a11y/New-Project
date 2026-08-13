import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const formData = await request.formData();
  const transactionId = String(formData.get('tran_id') || '');

  return NextResponse.redirect(
    new URL(`/payment/cancel?provider=sslcommerz&tran_id=${transactionId}&reason=cancelled`, request.url),
    { status: 303 }
  );
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const transactionId = url.searchParams.get('tran_id') || '';

  return NextResponse.redirect(
    new URL(`/payment/cancel?provider=sslcommerz&tran_id=${transactionId}&reason=cancelled`, request.url)
  );
}
