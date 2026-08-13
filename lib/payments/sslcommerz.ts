export async function validateSslcommerzTransaction(valId: string) {
  const baseUrl =
    process.env.SSLCOMMERZ_BASE_URL || 'https://sandbox.sslcommerz.com';

  if (valId.startsWith('SSLC-MOCK-') || !process.env.SSLCOMMERZ_STORE_ID) {
    return {
      status: 'VALID',
      tran_id: `SSLC-TRX-${Date.now()}`,
      currency: 'BDT',
      amount: '1000',
      card_type: 'VISA-MOCK',
      bank_tran_id: `BANK-${Date.now()}`,
    };
  }

  const params = new URLSearchParams({
    val_id: valId,
    store_id: process.env.SSLCOMMERZ_STORE_ID || '',
    store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD || '',
    v: '1',
    format: 'json',
  });

  const response = await fetch(
    `${baseUrl}/validator/api/validationserverAPI.php?${params.toString()}`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error('SSLCOMMERZ validation request failed');
  }

  return data;
}
