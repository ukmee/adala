import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    
    try {
      if (isLogin) {
        if (email === 'enter@adalatek.online' && password === 'adalatek@22') {
          localStorage.setItem('isAuthenticated', 'true');
          localStorage.setItem('fullName', 'خديجة حيتالة');
          localStorage.setItem('avatar', '/hitala.png');
          localStorage.setItem('address', 'المشرية - النعامة');
          navigate('/dashboard');
          return;
        }

        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/dashboard');
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/dashboard'); 
      }
    } catch (error: any) {
      setErrorMsg(error.message || "حدث خطأ أثناء المصادقة");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
      if (error) throw error;
    } catch (error: any) {
      setErrorMsg(error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0a0a0a] font-sans selection:bg-accent/20">
      {/* Left Side - Visuals (hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden flex-col justify-center items-center p-12 text-white perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1B3A6B]/20 to-[#0a0a0a] z-0 animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent z-0"></div>
        
        <div className="relative z-10 flex flex-col items-center max-w-md text-center transform-style-3d hover:-translate-y-2 hover:scale-105 transition-transform duration-700">
          <Link to="/" className="w-24 h-24 flex items-center justify-center mb-8 backdrop-blur-sm border border-white/5 rounded-2xl p-2 hover:border-accent/30 transition-all duration-500">
            <img src="/adalatek.png" alt="عدالتك" className="w-full h-full object-contain brightness-0 invert drop-shadow-[0_0_15px_rgba(244,168,39,0.5)]" />
          </Link>

          <p className="text-lg text-gray-300 opacity-90 leading-relaxed font-light">
            النظام القانوني المتكامل. أدِر قضاياك، تواصل مع المحامين، وتابع مواعيدك بكل سهولة وأمان في بيئة رقمية موثوقة.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-background">
        <div className="w-full max-w-md relative z-10">
          {/* Mobile Logo */}
          <div className="md:hidden flex items-center mb-8 justify-center">
            <Link to="/">
              <img src="/adalatek.png" alt="عدالتك" className="h-14 w-auto object-contain mix-blend-multiply drop-shadow-sm transition-transform hover:scale-105" />
            </Link>
          </div>

          <div className="bg-surface/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/60">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 relative bg-white/60">
              <button 
                onClick={() => { setIsLogin(true); setErrorMsg(''); }}
                className={cn(
                  "flex-1 py-4 font-semibold text-sm border-b-2 transition-all duration-300",
                  isLogin ? "text-primary border-accent bg-accent/5" : "text-gray-500 border-transparent hover:bg-gray-50"
                )}
              >
                تسجيل الدخول
              </button>
              <button 
                onClick={() => { setIsLogin(false); setErrorMsg(''); }}
                className={cn(
                  "flex-1 py-4 font-semibold text-sm border-b-2 transition-all duration-300",
                  !isLogin ? "text-primary border-accent bg-accent/5" : "text-gray-500 border-transparent hover:bg-gray-50"
                )}
              >
                إنشاء حساب
              </button>
            </div>

            <div className="p-8">
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm text-right">
                  {errorMsg}
                </div>
              )}
              <AnimatePresence mode="wait">
                {isLogin ? (
                  <motion.form 
                    key="login"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleAuth}
                    className="flex flex-col gap-5 text-right"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-2">مرحباً بعودتك</h2>
                      <p className="text-gray-500 text-sm mb-6">قم بتسجيل الدخول للوصول إلى لوحة التحكم.</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">البريد الإلكتروني</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                            <span className="material-symbols-outlined text-[20px]">mail</span>
                          </span>
                          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full pr-10 pl-3 py-3 bg-white border border-gray-200 rounded-xl text-dark focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all shadow-sm" placeholder="name@example.com" dir="ltr" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1.5 ">
                          <label className="block text-sm font-semibold text-gray-700">كلمة المرور</label>
                          <a href="#" className="text-xs font-semibold text-accent hover:text-primary transition-colors">نسيت كلمة المرور؟</a>
                        </div>
                        <div className="relative">
                          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                            <span className="material-symbols-outlined text-[20px]">lock</span>
                          </span>
                          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full pr-10 pl-3 py-3 bg-white border border-gray-200 rounded-xl text-dark focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all shadow-sm" placeholder="••••••••" dir="ltr" />
                        </div>
                      </div>
                    </div>

                    <button disabled={loading} type="submit" className="w-full py-3 mt-4 bg-accent text-dark font-bold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50">
                      {loading ? 'جاري الدخول...' : 'دخول'}
                    </button>

                    <div className="relative my-5">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-3 bg-white text-gray-500 rounded-full border border-gray-200 text-xs">أو</span>
                      </div>
                    </div>

                    <button type="button" onClick={handleGoogle} className="w-full py-3 px-4 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm">
                      المتابعة باستخدام Google
                    </button>
                  </motion.form>
                ) : (
                  <motion.form 
                    key="register"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleAuth}
                    className="flex flex-col gap-5 text-right"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-2">إنشاء حساب جديد</h2>
                      <p className="text-gray-500 text-sm mb-6">انضم إلى منصة عدالتك لإدارة شؤونك القانونية.</p>
                    </div>

                    <div className="mb-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">نوع الحساب</label>
                      <div className="grid grid-cols-3 gap-3">
                        <label className="cursor-pointer group">
                          <input type="radio" name="acc_type" className="peer sr-only" defaultChecked />
                          <div className="p-3 border border-gray-200 bg-white rounded-xl text-center hover:bg-gray-50 transition-all peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:text-[color:var(--color-primary)]">
                            <span className="material-symbols-outlined block mb-1">person</span>
                            <span className="text-xs font-semibold">فرد</span>
                          </div>
                        </label>
                        <label className="cursor-pointer group">
                          <input type="radio" name="acc_type" className="peer sr-only" />
                          <div className="p-3 border border-gray-200 bg-white rounded-xl text-center hover:bg-gray-50 transition-all peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:text-[color:var(--color-primary)]">
                            <span className="material-symbols-outlined block mb-1">gavel</span>
                            <span className="text-xs font-semibold">محامي</span>
                          </div>
                        </label>
                        <label className="cursor-pointer group">
                          <input type="radio" name="acc_type" className="peer sr-only" />
                          <div className="p-3 border border-gray-200 bg-white rounded-xl text-center hover:bg-gray-50 transition-all peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:text-[color:var(--color-primary)]">
                            <span className="material-symbols-outlined block mb-1">domain</span>
                            <span className="text-xs font-semibold">شركة</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">الاسم الكامل</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                            <span className="material-symbols-outlined text-[20px]">badge</span>
                          </span>
                          <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required className="w-full pr-10 pl-3 py-3 bg-white border border-gray-200 rounded-xl text-dark focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all shadow-sm" placeholder="الاسم الرباعي" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">البريد الإلكتروني</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                            <span className="material-symbols-outlined text-[20px]">mail</span>
                          </span>
                          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full pr-10 pl-3 py-3 bg-white border border-gray-200 rounded-xl text-dark focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all shadow-sm" placeholder="name@example.com" dir="ltr" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">كلمة المرور</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                            <span className="material-symbols-outlined text-[20px]">lock</span>
                          </span>
                          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full pr-10 pl-3 py-3 bg-white border border-gray-200 rounded-xl text-dark focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all shadow-sm" placeholder="••••••••" dir="ltr" />
                        </div>
                      </div>
                    </div>

                    <button disabled={loading} type="submit" className="w-full py-3 mt-4 bg-primary text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50">
                      {loading ? 'جاري التسجيل...' : 'تسجيل حساب جديد'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="mt-8 text-center text-xs text-gray-500">
            بالتسجيل، أنت توافق على <Link to="/terms-of-service" className="text-accent hover:underline font-semibold">الشروط والأحكام</Link> و <Link to="/privacy-policy" className="text-accent hover:underline font-semibold">سياسة الخصوصية</Link>.
          </div>
        </div>
      </div>
    </div>
  );
}
