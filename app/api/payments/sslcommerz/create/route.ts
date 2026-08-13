import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  orderId: z.string().min(1),
  amount: z.number().positive(),
  customer: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(5),
    address: z.string().min(1),
    city: z.string().min(1),
  }),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());

    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const storeId = process.env.SSLCOMMERZ_STORE_ID;
    const storePasswd = process.env.SSLCOMMERZ_STORE_PASSWORD;
    const baseUrl = process.env.SSLCOMMERZ_BASE_URL || 'https://sandbox.sslcommerz.com';

    // If no credentials configured, return mock gateway session for smooth preview
    if (!storeId || storeId === 'your_store_id') {
      const mockSessionKey = `mock_session_${Date.now()}`;
      return NextResponse.json({
        paymentUrl: `${appUrl}/api/payments/sslcommerz/success?tran_id=${body.orderId}&val_id=SSLC-MOCK-${Date.now()}`,
        sessionKey: mockSessionKey,
        transactionId: body.orderId,
      });
    }

    const form = new URLSearchParams();

    form.set('store_id', storeId);
    form.set('store_passwd', storePasswd!);
    form.set('total_amount', body.amount.toFixed(2));
    form.set('currency', 'BDT');
    form.set('tran_id', body.orderId);

    form.set('success_url', `${appUrl}/api/payments/sslcommerz/success`);
    form.set('fail_url', `${appUrl}/api/payments/sslcommerz/fail`);
    form.set('cancel_url', `${appUrl}/api/payments/sslcommerz/cancel`);
    form.set('ipn_url', `${appUrl}/api/payments/sslcommerz/ipn`);

    form.set('cus_name', body.customer.name);
    form.set('cus_email', body.customer.email);
    form.set('cus_phone', body.customer.phone);
    form.set('cus_add1', body.customer.address);
    form.set('cus_city', body.customer.city);
    form.set('cus_country', 'Bangladesh');

    form.set('shipping_method', 'NO');
    form.set('product_name', 'PartnerHub Website Package');
    form.set('product_category', 'Digital service');
    form.set('product_profile', 'general');

    const response = await fetch(
      `${baseUrl}/gwprocess/v4/session.php`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: form.toString(),
        cache: 'no-store',
      }
    );

    const data = await response.json();

    if (!response.ok || data.status !== 'SUCCESS' || !data.GatewayPageURL) {
      return NextResponse.json(
        { error: data.failedreason || 'Unable to create SSLCOMMERZ session' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      paymentUrl: data.GatewayPageURL,
      sessionKey: data.sessionkey,
      transactionId: body.orderId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Payment creation failed';

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
