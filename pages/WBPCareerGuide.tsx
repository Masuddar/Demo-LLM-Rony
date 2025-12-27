import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Target, Shield, Award, Book, CheckCircle2 } from 'lucide-react';

const WBPCareerGuide = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
      {/* Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-slate-50"></div>

      <div className="bg-indigo-900/95 backdrop-blur-xl text-white pt-24 pb-12 px-4 relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/30 rounded-full blur-[100px]"></div>
         </div>
         <div className="container mx-auto relative z-10 max-w-5xl">
          <button onClick={() => navigate('/')} className="flex items-center text-indigo-200 hover:text-white transition-colors mb-6 text-xs font-black uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </button>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">WBP Career Guide</h1>
          <p className="text-indigo-200 max-w-xl text-sm md:text-lg font-medium">The ultimate roadmap to joining the West Bengal Police Force. From constable to officer, we guide you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
        <div className="space-y-8 md:space-y-12">
           
           {/* Section 1 */}
           <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-white/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -mr-16 -mt-16"></div>
              
              <div className="flex items-center space-x-5 mb-8 relative z-10">
                 <div className="p-3.5 bg-indigo-100 rounded-2xl text-indigo-700 shrink-0 border border-indigo-200 shadow-inner"><Shield className="w-6 h-6 md:w-8 md:h-8" /></div>
                 <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight text-slate-900">Recruitment Process</h2>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 text-sm md:text-base font-medium">The selection process for WBP Constable & SI typically involves 5 rigorous stages designed to test your mental and physical fortitude:</p>
              <ul className="space-y-4">
                 {['Preliminary Written Test', 'Physical Measurement Test (PMT)', 'Physical Efficiency Test (PET)', 'Final Written Examination', 'Personality Test (Interview)'].map((step, i) => (
                    <li key={i} className="flex items-start md:items-center bg-slate-50 p-4 rounded-xl border border-slate-100 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30">
                       <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-black mr-4 shrink-0 shadow-lg">{i+1}</span>
                       <span className="text-sm md:text-base font-bold text-slate-800">{step}</span>
                    </li>
                 ))}
              </ul>
           </div>

           {/* Section 2 */}
           <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-white/50">
              <div className="flex items-center space-x-5 mb-8">
                 <div className="p-3.5 bg-emerald-100 rounded-2xl text-emerald-700 shrink-0 border border-emerald-200 shadow-inner"><Target className="w-6 h-6 md:w-8 md:h-8" /></div>
                 <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight text-slate-900">Physical Standards</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-shadow">
                    <h3 className="font-black uppercase text-xs tracking-widest mb-4 text-indigo-600 bg-indigo-50 w-fit px-3 py-1 rounded-lg">Constable (Male)</h3>
                    <div className="space-y-2">
                        <div className="flex items-center text-slate-700"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> <span className="font-bold">Height:</span> <span className="ml-2">167 cm</span></div>
                        <div className="flex items-center text-slate-700"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> <span className="font-bold">Weight:</span> <span className="ml-2">57 kg</span></div>
                        <div className="flex items-center text-slate-700"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> <span className="font-bold">Chest:</span> <span className="ml-2">78 cm (+5 exp)</span></div>
                    </div>
                 </div>
                 <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-shadow">
                    <h3 className="font-black uppercase text-xs tracking-widest mb-4 text-rose-600 bg-rose-50 w-fit px-3 py-1 rounded-lg">Constable (Lady)</h3>
                     <div className="space-y-2">
                        <div className="flex items-center text-slate-700"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> <span className="font-bold">Height:</span> <span className="ml-2">160 cm</span></div>
                        <div className="flex items-center text-slate-700"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" /> <span className="font-bold">Weight:</span> <span className="ml-2">49 kg</span></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Call to Action */}
           <div className="bg-slate-900 p-10 md:p-12 rounded-[3rem] text-white text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-[-50%] left-[-20%] w-[50%] h-[100%] bg-indigo-500/20 rounded-full blur-[100px]"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-xl">
                    <Award className="w-10 h-10 text-amber-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 tracking-tight">Ready to Serve?</h2>
                <p className="text-slate-400 mb-10 max-w-lg mx-auto text-base md:text-lg font-medium leading-relaxed">Join our dedicated WBP Mastery Batch. We cover both physical training guidance and written exam preparation to ensure your success.</p>
                <button onClick={() => navigate('/checkout/1')} className="w-full md:w-auto bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all hover:scale-105 shadow-xl shadow-slate-900/50">
                    Enroll in WBP Batch
                </button>
              </div>
           </div>
           
           <div className="h-10 md:hidden"></div>

        </div>
      </div>
    </div>
  );
};

export default WBPCareerGuide;