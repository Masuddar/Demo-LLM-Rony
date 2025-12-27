import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText } from 'lucide-react';

const Terms = () => {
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
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 uppercase tracking-tight">Terms & Conditions</h1>
        <p className="text-slate-500 font-medium mb-12">Effective Date: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="prose prose-slate max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight">
          
          <h3>1. Acceptance of Terms</h3>
          <p>By accessing or using the Rajatul Islam Academy platform, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>

          <h3>2. Accounts</h3>
          <p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

          <h3>3. Intellectual Property</h3>
          <p>The Service and its original content (including video lectures, PDF notes, and quizzes), features, and functionality are and will remain the exclusive property of Rajatul Islam Academy. Our content is protected by copyright and other laws of both India and foreign countries.</p>
          <p><strong>Warning:</strong> Sharing your account credentials or distributing our study materials unauthorizedly will lead to immediate account suspension without refund.</p>

          <h3>4. Course Enrollment & Access</h3>
          <ul>
            <li>Course access is valid only for the duration specified at the time of purchase.</li>
            <li>We reserve the right to modify course content to keep it up-to-date.</li>
            <li>Access to live classes depends on the schedule provided by the administration.</li>
          </ul>

          <h3>5. Limitation of Liability</h3>
          <p>In no event shall Rajatul Islam Academy, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>

          <h3>6. Governing Law</h3>
          <p>These Terms shall be governed and construed in accordance with the laws of West Bengal, India, without regard to its conflict of law provisions.</p>
        </div>
      </div>
    </div>
  );
};

export default Terms;