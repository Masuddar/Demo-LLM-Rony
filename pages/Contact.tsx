import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic to send email would go here
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-50/30 via-white to-slate-50"></div>

      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button onClick={() => navigate('/')} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
                <span className="text-indigo-600 font-black uppercase tracking-[0.3em] text-xs block mb-4">Get in Touch</span>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-6">We'd Love to Hear From You</h1>
                <p className="text-slate-600 text-lg font-medium mb-12">Have a question about our courses? Want to visit our campus? Reach out to us.</p>

                <div className="space-y-8">
                    <div className="flex items-start space-x-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 text-indigo-600 shrink-0">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 uppercase tracking-wide mb-1">Visit Us</h3>
                            <p className="text-slate-600">Chapra Bazar, Near Bus Stand<br/>Nadia, West Bengal - 741123</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 text-indigo-600 shrink-0">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 uppercase tracking-wide mb-1">Call Us</h3>
                            <p className="text-slate-600">+91 75859 76736<br/>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 text-indigo-600 shrink-0">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 uppercase tracking-wide mb-1">Email Us</h3>
                            <p className="text-slate-600">admission@rajatulislam.in<br/>support@rajatulislam.in</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
                {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <h3 className="text-2xl font-black text-slate-900 uppercase mb-6">Send a Message</h3>
                        
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Your Name</label>
                            <input 
                                type="text" 
                                required 
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-900" 
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                            <input 
                                type="email" 
                                required 
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-900" 
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Message</label>
                            <textarea 
                                required 
                                rows={4} 
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-900" 
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                            />
                        </div>

                        <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center shadow-lg">
                            Send Message <Send className="w-4 h-4 ml-2" />
                        </button>
                    </form>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                            <Send className="w-10 h-10 text-emerald-600" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 uppercase mb-2">Message Sent!</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">Thank you for reaching out. We will get back to you within 24 hours.</p>
                        <button onClick={() => setSubmitted(false)} className="mt-8 text-indigo-600 font-bold text-sm uppercase tracking-widest">Send Another</button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;