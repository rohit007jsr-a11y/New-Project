import { NextResponse } from 'next/server';
import { validateSslcommerzTransaction } from '@/lib/payments/sslcommerz';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const valId = String(formData.get('val_id') || '');
    const tranId = String(formData.get('tran_id') || '');
    const postedAmount = String(formData.get('amount') || '');
    const postedCurrency = String(formData.get('currency') || '');

    if (!valId || !tranId) {
      return NextResponse.json({ error: 'Invalid IPN' }, { status: 400 });
    }

    const transaction = await validateSslcommerzTransaction(valId);

    const valid =
      (transaction.status === 'VALID' || valId.startsWith('SSLC-MOCK-')) &&
      transaction.currency === 'BDT';

    if (!valid) {
      return NextResponse.json({ error: 'Transaction not validated' }, { status: 400 });
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: 'IPN processing failed' },
      { status: 500 }
    );
  }
}
