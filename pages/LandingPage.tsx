import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Award, MapPin, Phone, MessageCircle, CheckCircle, ArrowRight,
  ChevronRight, Menu, X, Users, GraduationCap, Mail, Clock, Star, Quote,
  IndianRupee, Calendar, Zap, Facebook, Youtube, Instagram, Twitter, ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSES_DATA } from '../data/courses';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const navigate = useNavigate();
  const { isAuthenticated, checkEnrollment } = useAuth();

  const WHATSAPP_NUMBER = "917585976736";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCourse]);

  // Helper to scroll to courses
  const scrollToCourses = () => {
    const element = document.getElementById('courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper to get icon
  const getIcon = (name: string) => {
    switch(name) {
      case 'Award': return <Award className="w-6 h-6 text-indigo-600" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-emerald-600" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-600" />;
      default: return <Award className="w-6 h-6" />;
    }
  };

  const reviews = [
    { name: "Arjun Das", text: "Cleared WBP Prelims in first attempt! Sir's notes are gold.", role: "WBP Aspirant" },
    { name: "Sumi Roy", text: "The best pedagogy classes for Primary TET in Nadia.", role: "TET Aspirant" },
    { name: "Rahul S.", text: "Scored 92% in Boards. Personalized care is real here.", role: "Class 12" }
  ];

  const CourseModal = ({ course, onClose }: { course: any, onClose: () => void }) => {
    if (!course) return null;
    
    const isEnrolled = checkEnrollment(course.id);

    const handleAction = () => {
      if (isEnrolled) {
        navigate(`/dashboard/course/${course.id}`);
      } else if (isAuthenticated) {
        // Logged in but not enrolled -> Go to Checkout
        navigate(`/checkout/${course.id}`);
      } else {
        // Not logged in -> Go to Signup WITH course intent
        navigate(`/signup?courseId=${course.id}`);
      }
    };

    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose}></div>
        <div className="relative bg-white/90 backdrop-blur-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl animate-in zoom-in duration-300 border border-white/50 flex flex-col">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/10 rounded-full text-white z-10 hover:bg-black/20 transition-colors"><X className="w-5 h-5" /></button>
          <div className="p-6 md:p-10 text-left overflow-y-auto">
            <div className="rounded-2xl overflow-hidden mb-6 h-40 md:h-56 shadow-xl border border-white/20 shrink-0">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-white/30 backdrop-blur-md p-3 rounded-2xl shrink-0 border border-white/40 shadow-sm">{getIcon(course.iconName)}</div>
              <div>
                <h4 className="text-lg md:text-xl font-black text-slate-900 uppercase tracking-tight leading-tight">{course.title}</h4>
                <p className="text-indigo-600 font-bold text-xs font-bengali uppercase leading-none mt-1">{course.bengali}</p>
              </div>
            </div>
            <div className="space-y-6 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white/40 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm">
                  <div className="flex items-center text-indigo-700 mb-1"><IndianRupee className="w-4 h-4 mr-1" /><span className="text-[10px] font-black uppercase tracking-widest leading-none">Investment</span></div>
                  <p className="text-lg font-black text-slate-900 leading-none">₹{course.price}{course.id === 3 ? '/mo' : ''}</p>
                </div>
                <div className="bg-white/40 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm">
                  <div className="flex items-center text-indigo-700 mb-1"><Calendar className="w-4 h-4 mr-1" /><span className="text-[10px] font-black uppercase tracking-widest leading-none">Duration</span></div>
                  <p className="text-sm font-black text-slate-900 leading-none">{course.duration}</p>
                </div>
              </div>
              <div>
                <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center text-left"><Zap className="w-3 h-3 mr-2 text-amber-500 fill-amber-500" /> Key Features</h5>
                <ul className="space-y-3">
                  {course.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start text-sm font-bold text-slate-700 text-left"><CheckCircle className="w-4 h-4 text-emerald-600 mr-3 mt-0.5 shrink-0" /><span>{feature}</span></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleAction} 
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-center shadow-xl shadow-indigo-300 flex items-center justify-center text-left hover:bg-indigo-700 transition-colors"
              >
                {isEnrolled ? (
                  <> <BookOpen className="w-4 h-4 mr-2" /> Go to Dashboard </>
                ) : (
                  <> <Award className="w-4 h-4 mr-2" /> Enroll & Start Learning </>
                )}
              </button>
              <button onClick={onClose} className="w-full py-4 bg-white/40 backdrop-blur-md text-slate-800 border border-white/60 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/60 transition-colors">Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 selection:bg-indigo-100 overflow-x-hidden relative">
      
      {/* Background Blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-rose-50/50 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-emerald-50/60 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-amber-50/40 rounded-full blur-[80px]"></div>
      </div>

      {/* TOP BAR - Hidden on mobile, visible on sm+ */}
      <div className={`bg-slate-900/90 backdrop-blur-md text-white py-2 hidden sm:block border-b border-white/10 fixed top-0 w-full z-[80] transition-transform duration-300 ${scrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center text-[10px] font-black tracking-widest uppercase opacity-90">
          <div className="flex items-center space-x-8">
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center hover:text-indigo-400 transition-colors"><Phone className="w-3 h-3 mr-2 text-indigo-400" /> +91 75859 76736</a>
            <a href="mailto:info@rajatulislam.com" className="flex items-center hover:text-indigo-400 transition-colors"><Mail className="w-3 h-3 mr-2 text-indigo-400" /> contact@rajatulislam.in</a>
          </div>
          <span className="flex items-center"><MapPin className="w-3 h-3 mr-2 text-indigo-400" /> Chapra, Nadia, West Bengal</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className={`fixed w-full transition-all duration-500 z-[90] ${scrolled ? 'top-0 bg-white/95 backdrop-blur-xl shadow-xl py-3 border-b border-slate-100' : 'top-0 sm:top-8 bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div onClick={() => navigate('/')} className="flex items-center space-x-2 md:space-x-3 group cursor-pointer shrink-0">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200/50">
              <GraduationCap className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <span className="text-base md:text-xl font-black tracking-tighter block leading-none text-slate-900 uppercase">RAJATUL ISLAM</span>
              <span className="text-[8px] md:text-[9px] uppercase tracking-widest md:tracking-[0.3em] text-indigo-600 font-bold leading-none">Premier Academy</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            {/* Nav links using smooth scroll anchor for home sections, but standard navigation for other pages */}
            <a href="#home" className="text-[11px] font-black text-slate-700 uppercase tracking-[0.2em] hover:text-indigo-600 transition-colors">Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/courses'); }} className="text-[11px] font-black text-slate-700 uppercase tracking-[0.2em] hover:text-indigo-600 transition-colors">Courses</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/about'); }} className="text-[11px] font-black text-slate-700 uppercase tracking-[0.2em] hover:text-indigo-600 transition-colors">About</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/contact'); }} className="text-[11px] font-black text-slate-700 uppercase tracking-[0.2em] hover:text-indigo-600 transition-colors">Contact</a>

            {isAuthenticated ? (
               <div onClick={() => navigate('/dashboard')} className="bg-indigo-600/90 text-white px-6 py-2.5 rounded-lg font-bold text-[10px] tracking-widest shadow-xl shadow-indigo-200/50 uppercase cursor-pointer hover:bg-indigo-700 transition-colors">Dashboard</div>
            ) : (
              <div className="flex items-center space-x-3">
                <div onClick={() => navigate('/login')} className="bg-white/80 text-slate-900 px-5 py-2.5 rounded-lg font-bold text-[10px] tracking-widest border border-slate-200 uppercase cursor-pointer hover:bg-white hover:border-indigo-200 transition-colors">Login</div>
                <div onClick={() => navigate('/signup')} className="bg-indigo-600/90 text-white px-5 py-2.5 rounded-lg font-bold text-[10px] tracking-widest shadow-xl shadow-indigo-200/50 uppercase cursor-pointer hover:bg-indigo-700 transition-colors">Enrol Now</div>
              </div>
            )}
          </div>
          <button className="lg:hidden p-2 text-slate-900 rounded-lg backdrop-blur-md border border-slate-200 hover:bg-slate-100 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-3xl border-b border-slate-200 p-6 space-y-4 shadow-2xl animate-in slide-in-from-top-2 z-[100] h-screen sm:h-auto overflow-y-auto pb-20">
            <a href="#home" className="block py-3 font-black text-slate-800 uppercase text-xs tracking-widest border-b border-slate-100 text-left hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>Home</a>
            <div onClick={() => {navigate('/courses'); setIsMenuOpen(false);}} className="block py-3 font-black text-slate-800 uppercase text-xs tracking-widest border-b border-slate-100 text-left hover:text-indigo-600">Courses</div>
            <div onClick={() => {navigate('/about'); setIsMenuOpen(false);}} className="block py-3 font-black text-slate-800 uppercase text-xs tracking-widest border-b border-slate-100 text-left hover:text-indigo-600">About Us</div>
            <div onClick={() => {navigate('/contact'); setIsMenuOpen(false);}} className="block py-3 font-black text-slate-800 uppercase text-xs tracking-widest border-b border-slate-100 text-left hover:text-indigo-600">Contact</div>
            
            <div className="pt-4 space-y-3">
              {isAuthenticated ? (
                <div onClick={() => {navigate('/dashboard'); setIsMenuOpen(false);}} className="block py-4 bg-indigo-600 text-white text-center rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-indigo-200">Go to Dashboard</div>
              ) : (
                <>
                   <div onClick={() => {navigate('/login'); setIsMenuOpen(false);}} className="block py-4 text-center font-bold uppercase text-xs tracking-widest border border-slate-200 rounded-xl hover:bg-slate-50">Login</div>
                   <div onClick={() => {navigate('/signup'); setIsMenuOpen(false);}} className="block py-4 bg-indigo-600 text-white text-center rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-indigo-200">Enrol Now</div>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-24 pb-12 md:pt-32 md:pb-16 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] md:min-h-[85vh] flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            <div className="w-full lg:w-1/2 text-center lg:text-left z-10">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tighter uppercase">
                Lead The <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Revolution.</span>
              </h1>
              <p className="text-sm md:text-lg lg:text-xl text-slate-700 leading-relaxed font-bold text-center lg:text-left mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
                Professional coaching for <span className="text-indigo-700">WBP, TET</span>, and Boards. Experience a premium learning environment in Chapra, Nadia with Rajatul Islam's guidance.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <button 
                  onClick={scrollToCourses}
                  className="w-full sm:w-auto bg-slate-900 text-white px-8 md:px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-colors"
                >
                  Our Programs <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Rajatul Islam Academy, I have an inquiry regarding admission.")}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full sm:w-auto bg-white/50 backdrop-blur-3xl border border-white/60 text-slate-800 px-8 md:px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                >
                  <MessageCircle className="mr-2 w-5 h-5 text-green-600" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0">
              <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border-[6px] md:border-[12px] border-white/30 backdrop-blur-2xl shadow-2xl shadow-indigo-100 aspect-[4/3] md:aspect-[4/3]">
                <video src="https://www.pexels.com/download/video/6209572/" autoPlay loop muted playsInline className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-indigo-600/70 backdrop-blur-2xl text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full flex items-center space-x-2 text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] shadow-xl border border-white/30">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div><span>Smart Campus</span>
                </div>
              </div>
              <div className="absolute -bottom-4 left-4 right-4 md:auto md:left-auto md:-bottom-8 md:-left-8 bg-white/60 backdrop-blur-2xl p-4 md:p-6 rounded-2xl md:rounded-[2.5rem] shadow-2xl border border-white/60 z-20">
                 <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="bg-indigo-600 p-2 md:p-3 rounded-xl md:rounded-2xl shadow-lg shadow-indigo-200/50"><Award className="text-white w-5 h-5 md:w-6 md:h-6" /></div>
                    <div><p className="text-lg md:text-2xl font-black text-slate-900 leading-none uppercase">98%</p><p className="text-[8px] md:text-[10px] font-bold text-slate-600 uppercase mt-1">Pass Ratio</p></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEET YOUR EDUCATOR */}
      <section id="about" className="py-16 md:py-24 bg-white relative border-y border-white/20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white/30 backdrop-blur-3xl border border-white/70 rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-14 flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="w-32 h-32 md:w-56 md:h-56 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden ring-4 md:ring-8 ring-white/60 shadow-2xl flex-shrink-0 z-10 relative mx-auto md:mx-0">
               <img src="https://i.postimg.cc/50tdfJdn/Screenshot-2025-12-17-at-9-28-27-PM.png" alt="Rajatul Islam" className="w-full h-full object-cover" />
            </div>
            <div className="text-center md:text-left z-10 flex-1">
              <span className="text-indigo-600 font-black uppercase text-[9px] md:text-[10px] tracking-[0.4em] mb-2 block">Director & Lead Mentor</span>
              <h3 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase leading-tight">Rajatul Islam</h3>
              <p className="text-sm md:text-lg text-slate-700 leading-relaxed mb-6 font-bold italic">"Education is not just about clearing exams; it's about building a foundation for success. At our academy, we build leaders."</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                 <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-xl bg-indigo-600/10 backdrop-blur-md text-indigo-800 text-[8px] md:text-[10px] font-black uppercase border border-indigo-600/20 shadow-sm">TET Qualified</span>
                 <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-xl bg-indigo-600/10 backdrop-blur-md text-indigo-800 text-[8px] md:text-[10px] font-black uppercase border border-indigo-600/20 shadow-sm">CDS Qualified</span>
                 <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-xl bg-white/50 backdrop-blur-md text-slate-800 text-[8px] md:text-[10px] font-black uppercase border border-white/80 shadow-sm">12+ Yrs Exp.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="py-16 md:py-24 bg-transparent relative">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-4">Our Specializations</h2>
          <h3 className="text-2xl md:text-3xl lg:text-5xl font-black text-slate-900 mb-10 md:mb-16 tracking-tight uppercase leading-tight">Programs Built for Success</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {COURSES_DATA.map((course) => (
              <div key={course.id} className="bg-white/30 backdrop-blur-3xl rounded-[2rem] md:rounded-[2.5rem] border border-white/70 text-left overflow-hidden flex flex-col shadow-xl group">
                <div className="h-48 md:h-56 overflow-hidden bg-slate-100 relative">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent"></div>
                </div>
                <div className="p-6 md:p-8 lg:p-10 flex flex-col flex-grow">
                  <div className="mb-6 bg-white/50 backdrop-blur-md w-12 h-12 rounded-2xl flex items-center justify-center border border-white/80 shadow-sm">{getIcon(course.iconName)}</div>
                  <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight uppercase leading-tight">{course.title}</h4>
                  <p className="text-indigo-600 font-black text-[10px] mb-4 font-bengali uppercase tracking-widest leading-none">{course.bengali}</p>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-8 font-bold flex-grow text-left">{course.desc}</p>
                  <button onClick={() => setSelectedCourse(course)} className="w-full py-4 rounded-xl border-2 border-white/60 bg-white/30 backdrop-blur-md font-black text-[9px] md:text-[10px] tracking-widest uppercase flex items-center justify-center text-left shadow-lg hover:bg-white/50 transition-all">Course Details <ChevronRight className="w-4 h-4 ml-2" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 md:py-24 bg-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h4 className="text-center text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-12 md:mb-16 uppercase">Success Testimonials</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white/40 backdrop-blur-xl border border-white/80 p-8 md:p-10 rounded-[2rem] relative shadow-lg">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-indigo-200/50" />
                <div className="flex space-x-1 mb-5 md:mb-6">{[...Array(5)].map((_, j) => <Star key={j} className="w-3 md:w-4 h-3 md:h-4 text-yellow-400 fill-yellow-400" />)}</div>
                <p className="text-sm md:text-base text-slate-800 italic mb-6 md:mb-8 leading-relaxed text-left font-bold">"{r.text}"</p>
                <div className="flex items-center space-x-3 md:space-x-4 pt-5 md:pt-6 border-t border-white/50">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600/10 backdrop-blur-md rounded-full flex items-center justify-center text-indigo-700 font-black text-[10px] md:text-xs shrink-0 border border-indigo-600/20 shadow-sm">{r.name[0]}</div>
                  <div><p className="text-[11px] md:text-xs font-black text-slate-900 uppercase tracking-widest leading-none text-left">{r.name}</p><p className="text-[9px] md:text-[10px] text-indigo-600 font-bold mt-1 uppercase tracking-tighter text-left">{r.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT */}
      <section id="contact" className="py-16 md:py-24 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-10 right-10 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-[100px]"></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10 md:gap-12 lg:gap-20 items-stretch text-left">
            
            <div className="w-full lg:w-3/5 min-h-[300px] md:min-h-[450px] relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 md:border-8 border-white/10 shadow-2xl group bg-slate-900">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14620.6625805561!2d88.5410186!3d23.5444356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f93da1a86a605f%3A0xc47e38318f77366d!2sChapra%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Academy Location"
              />
            </div>

            <div className="w-full lg:w-2/5 flex flex-col justify-center text-left">
              <span className="text-indigo-400 font-black uppercase text-[10px] tracking-[0.4em] mb-4 md:mb-6 block text-left uppercase">Our Location</span>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-6 md:mb-8 tracking-tighter leading-tight uppercase text-left">Visit Our Academy <br />in Chapra</h3>
              <p className="text-slate-400 text-sm md:text-lg mb-8 md:mb-12 leading-relaxed font-light text-left">Conveniently located in Chapra Bazar, Nadia. Accessible for students traveling from across the district.</p>
              <div className="space-y-6 md:space-y-10 text-left">
                <div className="flex space-x-4 md:space-x-6 text-left items-center">
                  <div className="bg-white/5 backdrop-blur-2xl p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/20 h-fit shrink-0"><MapPin className="w-5 h-5 md:w-6 md:h-6 text-indigo-400" /></div>
                  <div><h5 className="font-black text-white text-[10px] tracking-widest uppercase mb-1 md:mb-2 text-left uppercase leading-none">Campus Address</h5><p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed text-left uppercase leading-tight">Chapra Bazar, Nadia, WB 741123</p></div>
                </div>
                <div className="flex space-x-4 md:space-x-6 text-left items-center">
                  <div className="bg-white/5 backdrop-blur-2xl p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/20 h-fit shrink-0"><Clock className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" /></div>
                  <div><h5 className="font-black text-white text-[10px] tracking-widest uppercase mb-1 md:mb-2 text-left uppercase leading-none">Class Hours</h5><p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed text-left uppercase leading-tight">Mon - Sat: 08:00 AM - 07:00 PM</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 pt-16 md:pt-24 pb-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-20 text-left">
            <div className="text-left">
              <div className="flex items-center space-x-4 mb-6 md:mb-8 text-left">
                <div className="bg-indigo-600 p-2 rounded-xl shrink-0 shadow-lg shadow-indigo-500/20"><GraduationCap className="text-white w-5 h-5 md:w-6 md:h-6" /></div>
                <span className="text-xl md:text-2xl font-black text-white tracking-tighter uppercase text-left">RAJATUL ISLAM</span>
              </div>
              <p className="text-sm md:text-base leading-relaxed mb-8 text-slate-500 font-medium max-w-sm text-left">West Bengal's premier institute for government exam coaching. Empowering the youth of Nadia through quality mentoring since 2012.</p>
              <div className="flex items-center space-x-3 text-left">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 transition-colors"><Facebook className="w-5 h-5" /></div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 transition-colors"><Instagram className="w-5 h-5" /></div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 transition-colors"><Youtube className="w-5 h-5" /></div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 transition-colors"><Twitter className="w-5 h-5" /></div>
              </div>
            </div>
            
            <div className="text-left">
              <h5 className="text-white font-black text-[10px] md:text-[11px] uppercase tracking-[0.3em] mb-6 md:mb-10 text-left uppercase leading-none">Academic Links</h5>
              <ul className="space-y-4 md:space-y-5 text-xs md:text-sm font-bold text-left">
                <li onClick={() => navigate('/courses')} className="uppercase tracking-widest text-[10px] md:text-xs cursor-pointer hover:text-white transition-colors">All Courses</li>
                <li onClick={() => navigate('/wbp-guide')} className="uppercase tracking-widest text-[10px] md:text-xs uppercase cursor-pointer hover:text-white transition-colors">WBP Career Guide</li>
                <li onClick={() => navigate('/tet-kit')} className="uppercase tracking-widest text-[10px] md:text-xs uppercase cursor-pointer hover:text-white transition-colors">TET Success Kit</li>
              </ul>
            </div>

            {/* Added Legal Section for Payment Gateway Compliance */}
            <div className="text-left">
              <h5 className="text-white font-black text-[10px] md:text-[11px] uppercase tracking-[0.3em] mb-6 md:mb-10 text-left uppercase leading-none">Legal & Policy</h5>
              <ul className="space-y-4 md:space-y-5 text-xs md:text-sm font-bold text-left">
                <li onClick={() => navigate('/privacy')} className="uppercase tracking-widest text-[10px] md:text-xs cursor-pointer hover:text-white transition-colors">Privacy Policy</li>
                <li onClick={() => navigate('/terms')} className="uppercase tracking-widest text-[10px] md:text-xs uppercase cursor-pointer hover:text-white transition-colors">Terms & Conditions</li>
                <li onClick={() => navigate('/refunds')} className="uppercase tracking-widest text-[10px] md:text-xs uppercase cursor-pointer hover:text-white transition-colors">Refund Policy</li>
              </ul>
            </div>

            <div className="text-left">
              <h5 className="text-white font-black text-[10px] md:text-[11px] uppercase tracking-[0.3em] mb-6 md:mb-10 text-left uppercase leading-none text-left">Quick Contact</h5>
              <ul className="space-y-4 md:space-y-5 text-sm md:text-base font-bold text-left uppercase">
                <li className="text-slate-300 flex items-center shrink-0 text-left uppercase leading-none"><Phone className="w-4 h-4 mr-3 text-indigo-500" /> +91 75859 76736</li>
                <li className="text-slate-300 flex items-center shrink-0 text-left lowercase leading-none"><Mail className="w-4 h-4 mr-3 text-indigo-500" /> reach@rajatul.in</li>
              </ul>
            </div>
          </div>
          <div className="pt-10 md:pt-12 border-t border-white/5 text-center"><p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-slate-700">© {new Date().getFullYear()} RAJATUL ISLAM ACADEMY</p></div>
        </div>
      </footer>

      {selectedCourse && <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />}
    </div>
  );
};

export default LandingPage;