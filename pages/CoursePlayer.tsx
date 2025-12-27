import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayCircle, FileText, Lock, ChevronLeft, Download, Menu, X } from 'lucide-react';
import { COURSES_DATA, Lecture } from '../data/courses';
import { useAuth } from '../context/AuthContext';

const CoursePlayer = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { checkEnrollment } = useAuth();
  
  const course = COURSES_DATA.find(c => c.id === Number(courseId));
  const isEnrolled = checkEnrollment(Number(courseId));

  // Default to first unlocked video
  const [activeLecture, setActiveLecture] = useState<Lecture | null>(course ? course.lectures[0] : null);
  const [activeTab, setActiveTab] = useState<'lectures' | 'notes'>('lectures');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar toggle

  if (!course) return <div className="text-white p-10">Course not found</div>;
  if (!isEnrolled) {
      // Basic protection if user navigates manually
      setTimeout(() => navigate(`/checkout/${courseId}`), 100);
      return <div className="text-white p-10">Redirecting to checkout...</div>;
  }

  return (
    // Use h-[100dvh] for mobile browsers to avoid address bar cutting off content
    <div className="min-h-screen md:h-screen bg-slate-950 text-white flex flex-col md:flex-row overflow-hidden font-sans h-[100dvh]">
      
      {/* HEADER (Mobile Only) */}
      <div className="md:hidden bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center z-50 shrink-0">
         <div className="flex items-center min-w-0">
            <button onClick={() => navigate('/dashboard')} className="mr-3 shrink-0">
               <ChevronLeft className="w-5 h-5 text-slate-400" />
            </button>
            <span className="font-bold text-sm truncate">{course.title}</span>
         </div>
         <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-800 rounded-lg shrink-0 ml-2">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
         </button>
      </div>

      {/* LEFT: Player Area */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto relative z-10 scrollbar-hide">
        <div className="hidden md:flex p-4 bg-slate-900 border-b border-slate-800 items-center justify-between shrink-0">
          <div className="flex items-center">
            <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-slate-800 rounded-lg mr-4 transition-colors">
              <ChevronLeft className="w-5 h-5 text-slate-400" />
            </button>
            <h1 className="font-bold text-lg truncate text-slate-200">{course.title} <span className="text-slate-600 mx-2">/</span> {activeLecture?.title}</h1>
          </div>
        </div>

        {/* Video Container - Responsive Aspect Ratio */}
        <div className="w-full bg-black shrink-0 relative aspect-video md:h-auto md:flex-1 md:max-h-[60vh] lg:max-h-[70vh]">
          {activeLecture ? (
            <iframe 
              className="w-full h-full"
              src={activeLecture.videoUrl} 
              title={activeLecture.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <PlayCircle className="w-16 h-16 text-slate-700 mb-4" />
              <p className="text-slate-500">Select a lecture to start</p>
            </div>
          )}
        </div>

        {/* Description Area */}
        <div className="p-6 bg-slate-950 flex-grow">
          <h2 className="text-lg md:text-2xl font-bold mb-2 leading-tight">{activeLecture?.title}</h2>
          <p className="text-slate-400 text-xs md:text-sm font-medium uppercase tracking-widest mb-6">Duration: {activeLecture?.duration}</p>
          
          <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 max-w-3xl">
             <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-2">Lecture Description</h3>
             <p className="text-slate-400 text-sm leading-relaxed">In this lecture, we cover the fundamental concepts required for the upcoming modules. Ensure you have your notebook ready.</p>
          </div>
          {/* Bottom padding for mobile to allow scrolling past content */}
          <div className="h-20 md:hidden"></div>
        </div>
      </div>

      {/* RIGHT: Sidebar (Responsive) */}
      <div className={`
        fixed inset-0 bg-slate-900 z-40 transform transition-transform duration-300 md:relative md:transform-none md:w-96 border-l border-slate-800 flex flex-col h-full
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        <div className="p-4 md:hidden border-b border-slate-800 flex justify-between items-center shrink-0">
           <h3 className="font-black uppercase tracking-widest text-xs">Course Content</h3>
           <button onClick={() => setIsSidebarOpen(false)}><X className="w-5 h-5" /></button>
        </div>

        <div className="flex border-b border-slate-800 shrink-0">
          <button 
            onClick={() => setActiveTab('lectures')}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'lectures' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            Lectures
          </button>
          <button 
            onClick={() => setActiveTab('notes')}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'notes' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            Notes (PDF)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20 md:pb-4 scrollbar-thin scrollbar-thumb-slate-700">
          {activeTab === 'lectures' ? (
            course.lectures.map((lecture, idx) => (
              <div 
                key={lecture.id}
                onClick={() => {
                  if (!lecture.isLocked) {
                    setActiveLecture(lecture);
                    setIsSidebarOpen(false); // Close on selection (mobile)
                  }
                }}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer group ${
                  activeLecture?.id === lecture.id 
                    ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-900/20' 
                    : lecture.isLocked 
                      ? 'bg-slate-900 border-slate-800 opacity-60 cursor-not-allowed' 
                      : 'bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full shrink-0 ${activeLecture?.id === lecture.id ? 'bg-white/20' : 'bg-black/20'}`}>
                    {lecture.isLocked ? <Lock className="w-3 h-3" /> : <PlayCircle className="w-3 h-3" />}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-bold leading-tight line-clamp-1 ${activeLecture?.id === lecture.id ? 'text-white' : 'text-slate-300'}`}>
                      {idx + 1}. {lecture.title}
                    </p>
                    <p className={`text-[10px] mt-1 font-medium ${activeLecture?.id === lecture.id ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {lecture.duration}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            course.notes.map((note) => (
              <div key={note.id} className="p-4 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400 border border-rose-500/20">
                    <FileText className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{note.title}</p>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-white" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursePlayer;