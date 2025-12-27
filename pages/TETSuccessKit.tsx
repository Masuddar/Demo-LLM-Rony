import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BookOpen, PenTool, Brain, Download, GraduationCap } from 'lucide-react';

const TETSuccessKit = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
       {/* Background */}
       <div className="fixed inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-slate-50"></div>

      <div className="bg-emerald-900/95 backdrop-blur-xl text-white pt-24 pb-12 px-4 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-500/30 rounded-full blur-[100px]"></div>
         </div>
         <div className="container mx-auto relative z-10 max-w-5xl">
          <button onClick={() => navigate('/')} className="flex items-center text-emerald-200 hover:text-white transition-colors mb-6 text-xs font-black uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </button>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">TET Success Kit</h1>
          <p className="text-emerald-200 max-w-xl text-sm md:text-lg font-medium">Your all-in-one resource bank to crack the Teacher Eligibility Test. Curated by experts.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
           {/* Card 1 */}
           <div className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl border border-white/80 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
              <div className="p-4 bg-emerald-100 rounded-2xl text-emerald-600 mb-6 border border-emerald-200 shadow-inner">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="font-black text-xl mb-3 text-slate-900 uppercase tracking-tight">Child Psychology</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">Master the core concepts of CDP with our simplified notes designed for easy retention.</p>
           </div>
           
           {/* Card 2 */}
           <div className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl border border-white/80 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
              <div className="p-4 bg-indigo-100 rounded-2xl text-indigo-600 mb-6 border border-indigo-200 shadow-inner">
                 <PenTool className="w-8 h-8" />
              </div>
              <h3 className="font-black text-xl mb-3 text-slate-900 uppercase tracking-tight">Pedagogy</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">Subject-specific pedagogical approaches for Math, English, and Bengali explained simply.</p>
           </div>

           {/* Card 3 */}
           <div className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl border border-white/80 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
              <div className="p-4 bg-amber-100 rounded-2xl text-amber-600 mb-6 border border-amber-200 shadow-inner">
                 <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="font-black text-xl mb-3 text-slate-900 uppercase tracking-tight">Previous Years</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">Solved papers from the last 5 years with detailed explanations and pattern analysis.</p>
           </div>
        </div>

        <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-slate-100 text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-12 -mt-12 pointer-events-none"></div>
           
           <GraduationCap className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
           <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 text-slate-900">Unlock The Full Kit</h2>
           <p className="text-slate-500 mb-10 max-w-lg mx-auto text-base md:text-lg font-medium">The complete success kit is available exclusively to our enrolled students. It includes 100+ PDFs, 50+ Mock Tests, and Live Doubt Clearing.</p>
           
           <div className="flex flex-col sm:flex-row justify-center gap-5">
              <button onClick={() => navigate('/checkout/2')} className="w-full sm:w-auto bg-emerald-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 hover:scale-105">
                 Enroll in TET Batch
              </button>
              <button className="w-full sm:w-auto bg-white border-2 border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-emerald-600 hover:text-emerald-600 transition-all hover:bg-emerald-50">
                 Download Syllabus
              </button>
           </div>
        </div>
        
        <div className="h-10 md:hidden"></div>
      </div>
    </div>
  );
};

export default TETSuccessKit;