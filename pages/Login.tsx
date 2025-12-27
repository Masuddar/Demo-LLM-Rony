import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // SAFETY: Ensure body scroll is enabled when this page mounts
  useEffect(() => {
    document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulate Backend API Call
    setTimeout(() => {
      // VALIDATION: Check against "Mock Database" in localStorage
      const registeredUsersStr = localStorage.getItem('ria_registered_users');
      const registeredUsers = registeredUsersStr ? JSON.parse(registeredUsersStr) : [];
      
      const foundUser = registeredUsers.find((u: any) => u.email === email && u.password === password);

      if (foundUser) {
          login(foundUser);
          navigate('/dashboard');
      } else {
          // Check if email exists but password wrong, or user totally missing
          const emailExists = registeredUsers.find((u: any) => u.email === email);
          if (emailExists) {
             setError("Incorrect password.");
          } else {
             setError("Account not found. You MUST Sign Up first.");
          }
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    // FIX: justify-start on mobile guarantees scrolling. sm:justify-center centers on larger screens.
    <div className="min-h-screen w-full bg-[#fcfcfd] relative flex flex-col justify-start sm:justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs (Fixed) */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-amber-50/40 rounded-full blur-[80px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md w-full">
        <div className="bg-white/60 backdrop-blur-2xl border border-white/70 py-8 px-4 shadow-2xl rounded-3xl sm:px-10 relative animate-in fade-in zoom-in duration-300">
          
          <button onClick={() => navigate('/')} className="absolute top-6 left-6 text-slate-500 hover:text-indigo-600 transition-colors p-2 hover:bg-white/50 rounded-full z-20">
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center mb-8 mt-6 sm:mt-0">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200/50 mb-4">
              <GraduationCap className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Student Portal</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">Access your courses and materials</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-bold text-center uppercase tracking-wide">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 placeholder-slate-400 transition-all shadow-sm"
                  placeholder="student@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 placeholder-slate-400 transition-all shadow-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform active:scale-[0.98] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></span> Logging In...</span>
              ) : "Login to Dashboard"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Don't have an account? <span onClick={() => navigate('/signup')} className="text-indigo-600 cursor-pointer font-bold hover:underline">Sign up</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;