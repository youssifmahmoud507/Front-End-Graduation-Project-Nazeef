import Link from 'next/link';
import { ArrowLeft, CreditCard, Lock, Wallet } from 'lucide-react';

// ملحوظة أمان: الصفحة دي كان فيها فورم لإدخال بيانات كارت (رقم/CVV) مش بتروح لأي مكان.
// المدفوعات بتتم من خلال صفحة دفع كاشير المستضافة أو المحفظة، ومبنجمعش بيانات كروت في التطبيق.
export default function Billing() {
  return (
    <div className="min-h-screen bg-white" dir="ltr">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 md:px-8 lg:px-12 py-4 z-10">
        <Link href="/" className="inline-block hover:opacity-70 transition-opacity">
          <ArrowLeft size={24} className="text-gray-900" strokeWidth={2} />
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 lg:px-12 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl text-gray-900 mb-8 md:mb-10">Billing</h1>

        <div className="border border-gray-200 rounded-2xl p-5 md:p-6 flex items-start gap-3">
          <CreditCard size={22} className="text-gray-400 mt-0.5" strokeWidth={2} />
          <div>
            <p className="text-gray-900 text-sm md:text-base font-medium">Card payments are handled securely at checkout</p>
            <p className="text-gray-500 text-sm md:text-base mt-1">
              When you pay for an order by card, you are redirected to our payment provider (Kashier).
              We never see or store your card details.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
          <Lock size={14} /> Secured by Kashier
        </div>

        <Link
          href="/wallet"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#1D6076] px-5 py-2.5 text-sm font-medium text-[#1D6076] hover:bg-[#1D6076]/5 transition-colors"
        >
          <Wallet size={18} /> Go to my wallet
        </Link>
      </div>
    </div>
  );
}
