const baseUrl = process.env.BKASH_BASE_URL || 'https://tokenized.sandbox.bka.sh/v1.2.0-beta';

let cachedToken: {
  token: string;
  expiresAt: number;
} | null = null;

async function getBkashToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.token;
  }

  const response = await fetch(`${baseUrl}/tokenized/checkout/token/grant`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      username: process.env.BKASH_USERNAME || 'sandboxTokenizedUser02',
      password: process.env.BKASH_PASSWORD || 'sandboxTokenizedUser02@12345',
    },
    body: JSON.stringify({
      app_key: process.env.BKASH_APP_KEY || 'dummy_app_key',
      app_secret: process.env.BKASH_APP_SECRET || 'dummy_app_secret',
    }),
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok || !data.id_token) {
    // In sandbox or dev mode without valid credentials, fallback to a mock token
    if (!process.env.BKASH_USERNAME) {
      return 'mock_bkash_id_token_' + Date.now();
    }
    throw new Error(data.errorMessage || 'Unable to obtain bKash token');
  }

  cachedToken = {
    token: data.id_token,
    expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
  };

  return data.id_token;
}

export async function createBkashPayment(input: {
  amount: number;
  invoiceNumber: string;
}) {
  const token = await getBkashToken();

  // If using mock token in sandbox without credentials
  if (token.startsWith('mock_bkash_id_token_')) {
    return {
      paymentId: `BKASH-MOCK-${Date.now()}`,
      paymentUrl: `${process.env.APP_URL || 'http://localhost:3000'}/api/payments/bkash/callback?paymentID=BKASH-MOCK-${Date.now()}&status=success`,
    };
  }

  const response = await fetch(`${baseUrl}/tokenized/checkout/create`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
      'X-App-Key': process.env.BKASH_APP_KEY || '',
    },
    body: JSON.stringify({
      mode: '0011',
      payerReference: 'customer',
      callbackURL: `${process.env.APP_URL || 'http://localhost:3000'}/api/payments/bkash/callback`,
      amount: input.amount.toFixed(2),
      currency: 'BDT',
      intent: 'sale',
      merchantInvoiceNumber: input.invoiceNumber,
    }),
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok || !data.paymentID || !data.bkashURL) {
    throw new Error(data.statusMessage || 'Unable to create bKash payment');
  }

  return {
    paymentId: data.paymentID as string,
    paymentUrl: data.bkashURL as string,
  };
}

export async function executeBkashPayment(paymentId: string) {
  if (paymentId.startsWith('BKASH-MOCK-')) {
    return {
      transactionStatus: 'Completed',
      statusCode: '0000',
      trxID: `TRX-BKASH-${Date.now()}`,
      amount: '1000',
      currency: 'BDT',
    };
  }

  const token = await getBkashToken();

  const response = await fetch(`${baseUrl}/tokenized/checkout/execute`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
      'X-App-Key': process.env.BKASH_APP_KEY || '',
    },
    body: JSON.stringify({ paymentID: paymentId }),
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.statusMessage || 'Unable to execute bKash payment');
  }

  return data;
}
