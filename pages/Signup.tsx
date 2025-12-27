import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GraduationCap, ArrowLeft, User, Mail, Lock, MapPin, Phone, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { syncToSheets } from '../services/sheets';
import { COURSES_DATA } from '../data/courses';

const Signup = () => {
  const [searchParams] = useSearchParams();
  const preSelectedCourseId = searchParams.get('courseId');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    pin: '',
    courseId: preSelectedCourseId || ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // SAFETY: Ensure body scroll is enabled when this page mounts
  useEffect(() => {
    document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null); // Clear errors on typing
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLoading) return; // Prevent Double Submit
    
    setIsLoading(true);
    setError(null);

    // Basic Validation
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError("Please fill in all required fields.");
      setIsLoading(false);
      return;
    }

    // Get selected course details for more accurate sheet data
    const selectedCourse = COURSES_DATA.find(c => c.id.toString() === formData.courseId);
    const courseNameForSheet = selectedCourse ? selectedCourse.title : 'General Interest';

    try {
      // 1. Sync to Google Sheets
      // LOGIC CHANGE: If a course is selected, we SKIP sync here to avoid duplicates.
      // The Checkout page will handle the sync as a "Success" event.
      // If NO course is selected, we sync here to capture the Registration lead.
      if (!formData.courseId) {
        await syncToSheets({
          studentName: formData.name,
          email: formData.email,
          phone: formData.phone,
          courseName: courseNameForSheet,
          courseId: formData.courseId || 'N/A',
          paymentMethod: 'N/A',
          paymentStatus: 'Registration',
          transactionId: 'N/A',
          address: formData.address || 'N/A',
          pin: formData.pin || 'N/A',
          sourcePage: 'Signup Page'
        });
      }

      // 2. MOCK DATABASE: Save to localStorage
      const existingUsersStr = localStorage.getItem('ria_registered_users');
      const existingUsers = existingUsersStr ? JSON.parse(existingUsersStr) : [];
      
      if (existingUsers.find((u: any) => u.email === formData.email)) {
          throw new Error("Email already registered. Please Login.");
      }

      const newUser = {
        id: 'user_' + Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        pin: formData.pin,
        password: formData.password, 
        enrolledCourses: []
      };

      localStorage.setItem('ria_registered_users', JSON.stringify([...existingUsers, newUser]));
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      login(newUser);

      // 3. SMART REDIRECT: Go to Checkout if course selected, else Dashboard
      if (formData.courseId) {
        navigate(`/checkout/${formData.courseId}`);
      } else {
        navigate('/dashboard');
      }

    } catch (err: any) {
      console.error("Signup error:", err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fcfcfd] relative flex flex-col justify-start sm:justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs (Fixed Position) */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-rose-50/50 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-emerald-50/60 rounded-full blur-[140px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-2xl w-full">
        <div className="bg-white/60 backdrop-blur-2xl border border-white/70 py-8 px-4 shadow-2xl rounded-3xl sm:px-10 relative animate-in fade-in zoom-in duration-300">
          
          <button onClick={() => navigate('/')} className="absolute top-6 left-6 text-slate-500 hover:text-indigo-600 transition-colors p-2 hover:bg-white/50 rounded-full z-20">
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center mb-8 mt-6 sm:mt-0">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200/50 mb-4">
              <GraduationCap className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight text-center">Create Account</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium text-center">Join the revolution in education</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-bold text-center uppercase tracking-wide">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input type="text" name="name" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="Rajatul Islam" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input type="email" name="email" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="email@example.com" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Phone</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input type="tel" name="phone" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="9876543210" />
              </div>
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Full Address</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input type="text" name="address" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="Street, Village, Post Office" />
              </div>
            </div>

            {/* PIN */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">PIN Code</label>
              <input type="text" name="pin" required onChange={handleChange} className="w-full px-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="741123" />
            </div>

            {/* Interested Course (Optional/Pre-filled) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Interested Course</label>
              <div className="relative group">
                <BookOpen className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <select 
                  name="courseId" 
                  value={formData.courseId} 
                  onChange={handleChange} 
                  className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm appearance-none"
                >
                  <option value="">I'm not sure yet</option>
                  {COURSES_DATA.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input type="password" name="password" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 transition-all shadow-sm" placeholder="••••••••" />
              </div>
            </div>

            <div className="md:col-span-2 pt-6">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform active:scale-[0.98] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></span> Creating Account...</span>
                ) : (
                  formData.courseId ? "Create Account & Proceed to Pay" : "Create Account"
                )}
              </button>
            </div>
            
            <div className="md:col-span-2 text-center mt-2">
                <p className="text-sm text-slate-500 font-medium">Already have an account? <span onClick={() => navigate('/login')} className="text-indigo-600 cursor-pointer font-bold hover:underline">Log in</span></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;