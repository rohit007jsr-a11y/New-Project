'use client';

import React, { useState } from 'react';
import { Invoice } from '@/types';
import { useAgencyStore } from '@/lib/store';
import { useLanguage } from '@/lib/language-context';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Loader2, 
  CheckCircle2, 
  Lock,
  Smartphone,
  Building2,
  Upload,
  Copy,
  Check,
  PhoneCall,
  AlertCircle
} from 'lucide-react';

interface PaymentModalProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export default function PaymentModal({ invoice, onClose }: PaymentModalProps) {
  const { submitManualPayment } = useAgencyStore();
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState<'bkash' | 'nagad' | 'rocket' | 'sslcommerz' | 'bank' | 'cod'>('bkash');
  const [transactionId, setTransactionId] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);

  if (!invoice) return null;

  const getMerchantNumber = (prov: string) => {
    switch (prov) {
      case 'bkash': return '01700000000 (bKash Merchant Account)';
      case 'nagad': return '01700000000 (Nagad Merchant Account)';
      case 'rocket': return '01700000000 (Rocket Biller ID: 1234)';
      case 'bank': return 'DBBL AC: 123.105.98765 (PartnerHub BD, Gulshan Branch)';
      default: return '01700000000';
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNumber(text);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // eslint-disable-next-line react-hooks/purity
      const now = Date.now();
      const currentOrderId = invoice.id || `INV-${now}`;

      if (provider === 'bkash' || provider === 'sslcommerz') {
        const endpoint = provider === 'bkash' 
          ? '/api/payments/bkash/create' 
          : '/api/payments/sslcommerz/create';

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderId: currentOrderId,
            amount: amountBDT,
            customer: {
              name: invoice.client_name || 'Client',
              email: invoice.client_email || 'client@example.com',
              phone: senderPhone || '01700000000',
              address: 'Dhaka',
              city: 'Dhaka',
            }
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Unable to start payment gateway');
        }

        if (data.paymentUrl) {
          window.location.assign(data.paymentUrl);
          return;
        }
      }

      const generatedTrxId = transactionId || `TRX-${now.toString().slice(-6)}`;

      submitManualPayment({
        projectId: invoice.project_id,
        invoiceId: invoice.id,
        amountBDT: amountBDT,
        provider: provider as any,
        paymentMethod: `${provider.toUpperCase()} Manual Payment`,
        transactionId: generatedTrxId,
        senderName: invoice.client_name || 'Client',
        senderPhone: senderPhone || 'N/A',
        screenshotUrl: screenshotName ? `/uploads/${screenshotName}` : undefined
      });

      setPaymentSubmitted(true);
    } catch (err: unknown) {
      console.error(err);
      alert(err instanceof Error ? err.message : 'Payment error occurred');
    } finally {
      setLoading(false);
    }
  };

  const amountBDT = invoice.amount_bdt || Math.round(invoice.amount * 115);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!paymentSubmitted ? (
          <form onSubmit={handleProcessPayment}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  ইনভয়েস পেমেন্ট #{invoice.invoice_number}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {invoice.project_name || 'ওয়েবসাইট ডেলিভারি বিল'}
                </p>
              </div>
            </div>

            {/* BDT Amount Summary */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 mb-5 text-center">
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-1">
                পরিশোধযোগ্য মোট পরিমাণ (BDT)
              </span>
              <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                ৳{amountBDT.toLocaleString('en-US')}
              </span>
              <div className="text-[11px] text-slate-400 mt-1">
                মেয়াদ: {invoice.due_date} | প্রজেক্ট: {invoice.project_name || 'ওয়েবসাইট ডেভেলপমেন্ট'}
              </div>
            </div>

            {/* Payment Provider Options */}
            <div className="space-y-2 mb-5">
              <label className="block text-xs font-black uppercase text-slate-700 dark:text-slate-300">
                পেমেন্ট মাধ্যম নির্বাচন করুন:
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProvider('bkash')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'bkash'
                      ? 'bg-pink-50 dark:bg-pink-950/80 border-pink-500 text-pink-700 dark:text-pink-300 ring-2 ring-pink-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>bKash বিকাশ</span>
                  <span className="text-[10px] bg-pink-200 text-pink-900 px-1.5 py-0.5 rounded">Popular</span>
                </button>

                <button
                  type="button"
                  onClick={() => setProvider('nagad')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'nagad'
                      ? 'bg-orange-50 dark:bg-orange-950/80 border-orange-500 text-orange-700 dark:text-orange-300 ring-2 ring-orange-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>Nagad নগদ</span>
                  <span className="text-[10px] bg-orange-200 text-orange-900 px-1.5 py-0.5 rounded">Fast</span>
                </button>

                <button
                  type="button"
                  onClick={() => setProvider('rocket')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'rocket'
                      ? 'bg-purple-50 dark:bg-purple-950/80 border-purple-500 text-purple-700 dark:text-purple-300 ring-2 ring-purple-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>Rocket রকেট</span>
                  <span className="text-[10px] bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded">DBBL</span>
                </button>

                <button
                  type="button"
                  onClick={() => setProvider('sslcommerz')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'sslcommerz'
                      ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>SSLCOMMERZ / Card</span>
                  <span className="text-[10px] bg-blue-200 text-blue-900 px-1.5 py-0.5 rounded">Visa/Master</span>
                </button>

                <button
                  type="button"
                  onClick={() => setProvider('bank')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'bank'
                      ? 'bg-teal-50 dark:bg-teal-950/80 border-teal-500 text-teal-700 dark:text-teal-300 ring-2 ring-teal-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>ব্যাংক ট্রান্সফার</span>
                  <Building2 className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setProvider('cod')}
                  className={`p-3 rounded-xl border text-xs font-extrabold flex items-center justify-between ${
                    provider === 'cod'
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>ক্যাশ অন ডেলিভারি</span>
                  <ShieldCheck className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Instruction Box for Manual Gateway */}
            {['bkash', 'nagad', 'rocket', 'bank'].includes(provider) && (
              <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-5 text-xs text-amber-900 dark:text-amber-200 space-y-2">
                <div className="font-extrabold flex items-center justify-between">
                  <span>পেমেন্ট নির্দেশিকা ({provider.toUpperCase()}):</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('01700000000')}
                    className="flex items-center gap-1 text-[11px] bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 px-2 py-0.5 rounded"
                  >
                    {copiedNumber === '01700000000' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedNumber === '01700000000' ? 'কপি হয়েছে' : 'নম্বর কপি করুন'}</span>
                  </button>
                </div>
                <div className="text-[11px] font-mono bg-white dark:bg-slate-900 p-2 rounded-lg border border-amber-200 dark:border-amber-800/80 font-bold">
                  {getMerchantNumber(provider)}
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  <li>আপনার মোবাইল ব্যাংকিং অ্যাপ অথবা *247# ডায়াল করে &quot;Payment / Cash Out&quot; অপশনে যান।</li>
                  <li>উপরে উল্লিখিত মার্চেন্ট নম্বরে <b>৳{amountBDT.toLocaleString('en-US')}</b> টাকা পাঠান।</li>
                  <li>পেমেন্ট সফল হলে ট্রানজেকশন আইডি (TrxID) সংগ্রহ করে নিচে লিখুন।</li>
                </ol>
              </div>
            )}

            {/* Manual Form Inputs */}
            {['bkash', 'nagad', 'rocket', 'bank', 'cod'].includes(provider) && (
              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ট্রানজেকশন আইডি (TrxID) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: 9J38A10KL9"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    প্রেরকের মোবাইল নম্বর (Sender Phone) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="01711223344"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    পেমেন্ট স্ক্রিনশট বা রসিদ আপলোড (ঐচ্ছিক)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setScreenshotName(file.name);
                      }}
                      className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-700 dark:file:bg-emerald-950 dark:file:text-emerald-300 hover:file:bg-emerald-100 cursor-pointer"
                    />
                  </div>
                  {screenshotName && (
                    <div className="text-[10px] text-emerald-600 font-bold mt-1">
                      সংযুক্ত ফাইল: {screenshotName}
                    </div>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>পেমেন্ট তথ্য যাচাই করা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>পেমেন্ট ভেরিফিকেশন রিকোয়েস্ট পাঠান (৳{amountBDT.toLocaleString('en-US')})</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                পেমেন্ট তথ্য সফলভাবে জমা হয়েছে!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                আপনার ট্রানজেকশন আইডি <span className="font-mono font-bold text-emerald-600">{transactionId || 'TRX-SUBMITTED'}</span> সফলভাবে প্রাপ্ত হয়েছে। আমাদের অ্যাকাউন্টস টিম ১০-৩০ মিনিটের মধ্যে ভেরিফাই করে ইনভয়েস স্ট্যাটাস &quot;Paid&quot; হিসেবে আপডেট করবে।
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-left space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">ইনভয়েস নম্বর:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">#{invoice.invoice_number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">পরিমাণ:</span>
                <span className="font-bold text-emerald-600">৳{amountBDT.toLocaleString('en-US')} BDT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">গেটওয়ে:</span>
                <span className="uppercase font-bold text-slate-800 dark:text-slate-200">{provider}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md"
            >
              ড্যাশবোর্ডে ফিরে যান
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
