import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BookOpen, Award, Users, ArrowRight } from 'lucide-react';
import { COURSES_DATA } from '../data/courses';

const AllCourses = () => {
  const navigate = useNavigate();

  // Helper to get icon
  const getIcon = (name: string) => {
    switch(name) {
      case 'Award': return <Award className="w-6 h-6 text-indigo-600" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-emerald-600" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-600" />;
      default: return <Award className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
       {/* Background Blobs */}
       <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/40 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-rose-50/40 rounded-full blur-[100px]"></div>
      </div>

      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur-xl text-white pt-24 pb-12 px-4 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[150px] opacity-30"></div>
        <div className="container mx-auto relative z-10">
          <button onClick={() => navigate('/')} className="flex items-center text-slate-400 hover:text-white transition-colors mb-6 text-xs font-black uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </button>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">All Programs</h1>
          <p className="text-slate-400 max-w-xl text-sm md:text-base leading-relaxed font-medium">Comprehensive coaching tailored for West Bengal's competitive landscape. Choose your path to success.</p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES_DATA.map((course) => (
              <div key={course.id} className="bg-white/70 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden shadow-xl border border-white/80 group hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-300 flex flex-col hover:-translate-y-2">
                <div className="h-56 overflow-hidden bg-slate-100 relative shrink-0">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                     <span className="bg-white/90 backdrop-blur text-slate-900 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm border border-white">
                       {course.duration}
                     </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center space-x-3 mb-4">
                     <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100">{getIcon(course.iconName)}</div>
                     <span className="text-xs font-black uppercase tracking-widest text-slate-500">Certification</span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight uppercase leading-tight">{course.title}</h4>
                  <p className="text-indigo-600 font-black text-[10px] mb-5 font-bengali uppercase tracking-widest leading-none">{course.bengali}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow font-medium">{course.desc}</p>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200/60 mt-auto">
                     <div>
                       <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fee</span>
                       <span className="text-lg font-black text-indigo-600">₹{course.price}</span>
                     </div>
                     <button onClick={() => navigate(`/checkout/${course.id}`)} className="bg-slate-900 text-white pl-6 pr-5 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg flex items-center group-hover:shadow-xl">
                        Enroll Now <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                     </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
        {/* Bottom spacer for mobile */}
        <div className="h-10 md:hidden"></div>
      </div>
    </div>
  );
};

export default AllCourses;