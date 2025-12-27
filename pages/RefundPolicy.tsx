import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, RefreshCcw, AlertCircle } from 'lucide-react';

const RefundPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white"></div>

      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button onClick={() => navigate('/')} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 uppercase tracking-tight">Cancellation & Refund Policy</h1>
        <p className="text-slate-500 font-medium mb-12">Transparency is our core value.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                    <RefreshCcw className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-3">7-Day Refund Window</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                    We offer a 7-day money-back guarantee for our recorded courses. If you are not satisfied with the content quality, you may request a refund within 7 days of purchase, provided you have not consumed more than 20% of the content.
                </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 mb-6">
                    <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-3">Non-Refundable Items</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                    Live Batch enrollments and Physical Study Material kits are non-refundable once the batch has commenced or the materials have been dispatched.
                </p>
            </div>
        </div>

        <div className="prose prose-slate max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight">
          <h3>How to Request a Refund</h3>
          <p>To request a refund, please follow these steps:</p>
          <ol>
              <li>Email us at <strong>support@rajatulislam.in</strong> with your registered email ID and Order/Transaction ID.</li>
              <li>Subject line: "Refund Request - [Your Course Name]".</li>
              <li>Briefly explain the reason for the refund request (this helps us improve).</li>
          </ol>
          <p>Our team will verify your request and process the refund within 5-7 business days. The amount will be credited back to the original payment source.</p>

          <h3>Duplicate Payments</h3>
          <p>If you have made a duplicate payment by mistake, please contact us immediately. Such refunds are processed on priority within 48 hours.</p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;