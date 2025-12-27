import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, Lock, Eye } from 'lucide-react';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
      {/* Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white"></div>

      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button onClick={() => navigate('/')} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 uppercase tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 font-medium mb-12">Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="prose prose-slate max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight prose-a:text-indigo-600">
          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl mb-10 flex items-start gap-4">
            <Shield className="w-8 h-8 text-indigo-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-indigo-900 font-bold text-lg m-0">Our Commitment</h3>
              <p className="text-indigo-700 text-sm m-0 mt-2">Rajatul Islam Academy is committed to protecting the privacy of our students. This policy outlines how we handle your personal data in accordance with Indian Information Technology Rules, 2011.</p>
            </div>
          </div>

          <h3>1. Information We Collect</h3>
          <p>We collect information to provide better services to all our users. This includes:</p>
          <ul>
             <li><strong>Personal Information:</strong> Name, Email address, Phone number, and Postal address collected during signup or course purchase.</li>
             <li><strong>Academic Information:</strong> Course progress, quiz scores, and attendance records.</li>
             <li><strong>Payment Information:</strong> Transaction IDs and payment status. We <strong>DO NOT</strong> store your credit card or net banking details. All payments are processed via secure third-party gateways (Razorpay/PhonePe).</li>
          </ul>

          <h3>2. How We Use Information</h3>
          <p>We use the information we collect for the following purposes:</p>
          <ul>
             <li>To provide and maintain our Service.</li>
             <li>To notify you about changes to our Service.</li>
             <li>To provide customer support.</li>
             <li>To monitor the usage of the Service.</li>
          </ul>

          <h3>3. Data Security</h3>
          <p>The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>

          <h3>4. Third-Party Services</h3>
          <p>We may employ third-party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, or to assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.</p>

          <h3>5. Contact Us</h3>
          <p>If you have any questions about this Privacy Policy, please contact us:</p>
          <ul>
            <li>By email: privacy@rajatulislam.in</li>
            <li>By phone: +91 75859 76736</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;