import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, BookOpen, PlayCircle, Lock, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA } from '../data/courses';

const Dashboard = () => {
  const { user, logout, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Defensive check for user (should be handled by protected route, but safer here too)
  if (!user) {
    return <div className="p-10 text-center">Please log in to view dashboard.</div>;
  }

  const enrolledCourses = COURSES_DATA.filter(c => user.enrolledCourses.includes(c.id));
  const availableCourses = COURSES_DATA.filter(c => !user.enrolledCourses.includes(c.id));

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Dashboard Header */}
      <nav className="bg-white border-b border-slate-200 px-4 md:px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200/50">
               <GraduationCap className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm md:text-lg font-black text-slate-900 uppercase leading-none truncate max-w-[120px] sm:max-w-none">{user.name}</h1>
              <p className="text-[8px] md:text-xs text-slate-500 font-medium mt-1 uppercase tracking-wider">Student Dashboard</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-red-600 transition-colors border border-slate-200 px-3 py-2 rounded-lg hover:bg-red-50">
            <LogOut className="w-4 h-4 md:mr-2" /> <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* My Enrolled Courses Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">My Courses</h2>
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest shadow-sm">
              {enrolledCourses.length} Active
            </span>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 shadow-sm px-4">
              <BookOpen className="w-12 h-12 md:w-16 md:h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2">No Active Enrollments</h3>
              <p className="text-slate-500 mb-8 text-sm max-w-xs mx-auto">You haven't enrolled in any courses yet. Explore our programs below.</p>
              <button 
                onClick={() => document.getElementById('explore-courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
              >
                Browse Programs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {enrolledCourses.map(course => (
                <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group hover:shadow-2xl transition-all duration-300 flex flex-col">
                  <div className="h-48 overflow-hidden relative shrink-0">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                        {course.duration}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-lg md:text-xl font-black text-slate-900 mb-1 leading-tight">{course.title}</h3>
                    <p className="text-indigo-600 text-xs font-bold mb-6">{course.bengali}</p>
                    
                    {/* Mock Progress */}
                    <div className="mt-auto">
                      <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-2">
                        <span>Progress</span>
                        <span>0%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-6">
                        <div className="w-[5%] h-full bg-emerald-500 rounded-full"></div>
                      </div>

                      <button 
                        onClick={() => navigate(`/dashboard/course/${course.id}`)}
                        className="w-full bg-slate-900 text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg"
                      >
                        <PlayCircle className="w-4 h-4 mr-2" /> Continue Learning
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Explore Other Courses */}
        {availableCourses.length > 0 && (
          <div id="explore-courses" className="pt-8 border-t border-slate-200">
            <h2 className="text-lg md:text-xl font-black text-slate-500 uppercase tracking-widest mb-8">Explore More Programs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 opacity-90">
              {availableCourses.map(course => (
                <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-indigo-200 transition-all duration-300">
                  <div className="h-40 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                      <div className="bg-black/50 backdrop-blur-sm p-3 rounded-full text-white">
                        <Lock className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="text-lg font-black text-slate-900 leading-tight">{course.title}</h3>
                       <span className="text-sm font-bold text-indigo-600">₹{course.price}</span>
                    </div>
                    <p className="text-slate-500 text-xs font-medium mb-4 line-clamp-2">{course.desc}</p>
                    <button 
                      onClick={() => navigate(`/checkout/${course.id}`)}
                      className="w-full border-2 border-slate-200 text-slate-600 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:border-indigo-600 hover:text-indigo-600 transition-all"
                    >
                      Unlock Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;