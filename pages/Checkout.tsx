import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IndianRupee, QrCode, ShieldCheck, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA } from '../data/courses';
import { syncToSheets } from '../services/sheets';

const Checkout = () => {
  const { courseId } = useParams();
  const { user, enrollInCourse } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'summary' | 'processing' | 'success' | 'error'>('summary');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [isProcessing, setIsProcessing] = useState(false); // Strict Lock

  const course = COURSES_DATA.find(c => c.id === Number(courseId));

  // Defensive Check
  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900">Course Not Found</h2>
          <button onClick={() => navigate('/dashboard')} className="text-indigo-600 mt-4 font-bold">Go Back</button>
        </div>
      </div>
    );
  }

  // Ensure user data exists before payment
  if (user && (!user.phone || !user.address)) {
     // In a real app, redirect to profile completion. Here, we can warn or rely on signup data.
     // For safety, we will assume if they are here, they have basic data or we will use defaults in sync.
  }

  const handlePayment = async () => {
    if (!user) return; 
    if (isProcessing) return; // Prevent double click

    setIsProcessing(true);
    setStep('processing');
    
    // Simulate Payment Gateway Interaction
    const mockTxId = `TXN_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    try {
      // 1. Sync Purchase to Sheets
      // This is the CRITICAL STEP to prevent duplicates.
      // We wait for this to initiate.
      await syncToSheets({
        studentName: user.name,
        email: user.email,
        phone: user.phone || 'N/A', 
        courseName: course.title,
        courseId: course.id,
        paymentMethod: paymentMethod === 'upi' ? 'UPI / QR' : 'Credit / Debit Card',
        paymentStatus: 'Success',
        transactionId: mockTxId,
        address: user.address || 'N/A',
        pin: user.pin || 'N/A',
        sourcePage: 'Checkout Page'
      });

      // 2. Update Local State & Persistence
      enrollInCourse(course.id);
      
      // 3. Complete Flow with a delay for UX
      setTimeout(() => {
        setStep('success');
        setIsProcessing(false);
      }, 1500);

    } catch (error) {
      console.error("Payment Error:", error);
      setStep('error');
      setIsProcessing(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md w-full animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 uppercase mb-2">Payment Successful!</h2>
          <p className="text-slate-500 mb-8 font-medium">You have successfully enrolled in <br/><span className="text-indigo-600 font-bold">{course.title}</span>.</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (step === 'error') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md w-full animate-in zoom-in">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 uppercase mb-2">Payment Failed</h2>
          <p className="text-slate-500 mb-8 font-medium">Something went wrong. Please try again.</p>
          <button 
            onClick={() => { setStep('summary'); setIsProcessing(false); }}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="flex items-center text-slate-500 font-bold text-xs uppercase tracking-widest mb-8 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Cancel Checkout
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg h-fit">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Order Summary</h2>
            <div className="flex items-start space-x-4 mb-6">
              <img src={course.image} alt={course.title} className="w-20 h-20 object-cover rounded-xl shadow-sm" />
              <div>
                <h3 className="font-bold text-slate-900 leading-tight text-lg">{course.title}</h3>
                <p className="text-xs text-slate-500 mt-1 font-bold uppercase">{course.duration} Program</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm text-slate-600 font-medium">
                <span>Course Fee</span>
                <span>₹{course.price}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-slate-600 font-medium">
                <span>GST (18%)</span>
                <span>Included</span>
              </div>
            </div>
            <div className="flex justify-between items-center pt-6 mt-6 border-t border-slate-100">
              <span className="font-black text-slate-900 uppercase text-sm">Total Payable</span>
              <span className="font-black text-3xl text-indigo-600">₹{course.price}</span>
            </div>
          </div>

          {/* Payment Gateway Mock UI */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-indigo-100 relative overflow-hidden">
             {step === 'processing' && (
               <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-in fade-in">
                 <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                 <p className="text-xs font-black uppercase tracking-widest text-slate-500">Processing Payment...</p>
                 <p className="text-[10px] text-slate-400 mt-2">Do not close this window</p>
               </div>
             )}

            <div className="flex items-center space-x-2 mb-6 text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full border border-emerald-100">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">100% Secure Payment</span>
            </div>

            <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6">Choose Payment Method</h2>

            <div className="space-y-4 mb-8">
              {/* UPI Option */}
              <div 
                onClick={() => !isProcessing && setPaymentMethod('upi')}
                className={`border-2 rounded-xl p-4 cursor-pointer flex items-center justify-between transition-all ${paymentMethod === 'upi' ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-slate-100 hover:border-indigo-200'} ${isProcessing ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><QrCode className="w-6 h-6 text-slate-700" /></div>
                  <span className="font-bold text-slate-700 text-sm">UPI / QR Code</span>
                </div>
                {paymentMethod === 'upi' && <div className="w-4 h-4 bg-indigo-600 rounded-full shadow-sm border border-white"></div>}
              </div>

              {/* Card Option */}
              <div 
                onClick={() => !isProcessing && setPaymentMethod('card')}
                className={`border-2 rounded-xl p-4 cursor-pointer flex items-center justify-between transition-all ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-slate-100 hover:border-indigo-200'} ${isProcessing ? 'opacity-50 pointer-events-none' : ''}`}
              >
                 <div className="flex items-center space-x-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><IndianRupee className="w-6 h-6 text-slate-700" /></div>
                  <span className="font-bold text-slate-700 text-sm">Credit / Debit Card</span>
                </div>
                {paymentMethod === 'card' && <div className="w-4 h-4 bg-indigo-600 rounded-full shadow-sm border border-white"></div>}
              </div>
            </div>

            {paymentMethod === 'upi' && (
              <div className="mb-8 text-center bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300 animate-in fade-in slide-in-from-top-2">
                <p className="text-xs text-slate-500 mb-4 font-bold uppercase">Scan QR with PhonePe / GPay</p>
                <div className="w-32 h-32 bg-white mx-auto p-2 rounded-lg shadow-sm mb-4">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=rajatulislam@upi&pn=RajatulIslamAcademy&am=${course.priceNum}&cu=INR`} alt="QR Code" className="w-full h-full" />
                </div>
                <p className="text-[10px] text-slate-400">Mock Payment Mode Enabled</p>
              </div>
            )}

            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 shadow-lg shadow-slate-300 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing Transaction...' : `Pay ₹${course.price} Securely`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;