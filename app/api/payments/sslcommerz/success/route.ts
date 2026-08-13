import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const formData = await request.formData();
  const transactionId = String(formData.get('tran_id') || '');
  const valId = String(formData.get('val_id') || '');

  return NextResponse.redirect(
    new URL(`/payment/success?provider=sslcommerz&tran_id=${transactionId}&val_id=${valId}`, request.url),
    { status: 303 }
  );
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const transactionId = url.searchParams.get('tran_id') || 'ORDER-001';
  const valId = url.searchParams.get('val_id') || 'SSLC-MOCK';

  return NextResponse.redirect(
    new URL(`/payment/success?provider=sslcommerz&tran_id=${transactionId}&val_id=${valId}`, request.url)
  );
}
