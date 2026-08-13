import { NextResponse } from 'next/server';

export async function GET() {
  const isDemoMode = !process.env.STRIPE_SECRET_KEY;
  return NextResponse.json({ isDemoMode });
}
