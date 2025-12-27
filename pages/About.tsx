import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Award, Users, Library, MonitorPlay } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 relative">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-50/50 via-white to-slate-50"></div>

      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button onClick={() => navigate('/')} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="text-center mb-16">
           <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-6">About Our Academy</h1>
           <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">Empowering the youth of West Bengal with quality education, disciplined training, and a pathway to government service.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative group">
                <div className="absolute inset-0 bg-indigo-600 rounded-[2.5rem] rotate-3 group-hover:rotate-6 transition-transform opacity-20"></div>
                <img 
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Classroom" 
                    className="relative rounded-[2.5rem] shadow-2xl z-10 w-full object-cover aspect-square" 
                />
            </div>
            <div>
                <span className="text-indigo-600 font-black uppercase tracking-[0.3em] text-xs block mb-4">Our Mission</span>
                <h2 className="text-3xl font-black text-slate-900 mb-6 uppercase leading-tight">Bridging the Gap Between Ambition & Success</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Founded in 2012 by Mr. Rajatul Islam, our academy started with a humble batch of 10 students in Chapra, Nadia. Today, we stand as a beacon of hope for thousands of aspirants aiming for WBP, TET, and other competitive exams.
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                    We believe that quality education should not be a privilege of the few. Our hybrid model combines traditional classroom discipline with modern digital tools to reach students across West Bengal.
                </p>
                <div className="flex gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-md border border-slate-100 flex-1 text-center">
                        <h4 className="text-3xl font-black text-indigo-600">5k+</h4>
                        <p className="text-xs font-bold text-slate-500 uppercase mt-1">Selections</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-md border border-slate-100 flex-1 text-center">
                        <h4 className="text-3xl font-black text-indigo-600">12+</h4>
                        <p className="text-xs font-bold text-slate-500 uppercase mt-1">Years Legacy</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="mb-24">
            <h2 className="text-2xl md:text-3xl font-black text-center text-slate-900 uppercase mb-12">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { icon: Users, title: "Expert Faculty", desc: "Learn from TET & CDS qualified mentors." },
                    { icon: Library, title: "Study Material", desc: "Comprehensive notes updated for 2024 patterns." },
                    { icon: MonitorPlay, title: "Smart Classes", desc: "Digital board enabled classrooms & app support." },
                    { icon: Award, title: "Mock Tests", desc: "Weekly OMR-based tests to simulate exam feel." }
                ].map((feat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform">
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                            <feat.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 uppercase tracking-tight mb-2">{feat.title}</h3>
                        <p className="text-sm text-slate-500 font-medium">{feat.desc}</p>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase mb-8 relative z-10">Join the Revolution</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg font-medium relative z-10">Start your journey towards a government career today.</p>
            <button onClick={() => navigate('/signup')} className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-indigo-500 transition-colors relative z-10 shadow-xl shadow-indigo-900/50">
                Enroll Now
            </button>
        </div>
      </div>
    </div>
  );
};

export default About;