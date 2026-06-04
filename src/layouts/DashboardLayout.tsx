import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) {
      navigate('/auth');
    }
  }, [navigate]);

  const userName = localStorage.getItem('fullName') || 'خديجة حيتالة';
  const userAvatar = localStorage.getItem('avatar') || '/hitala.png';

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('fullName');
    localStorage.removeItem('avatar');
    navigate('/auth');
  };

  const navItems = [
    { name: 'لوحة التحكم', path: '/dashboard', icon: 'dashboard' },
    { name: 'القضايا', path: '/dashboard/cases', icon: 'gavel' },
    { name: 'المواعيد', path: '/dashboard/schedule', icon: 'calendar_today' },
    { name: 'المكتبة', path: '/dashboard/library', icon: 'menu_book' },
    { name: 'المحامون', path: '/dashboard/lawyers', icon: 'person_search' },
    { name: 'الذكاء الاصطناعي', path: '/dashboard/assistant', icon: 'psychology' },
    { name: 'الشركات', path: '/dashboard/corporate', icon: 'domain' },
    { name: 'الإعدادات', path: '/dashboard/profile', icon: 'settings' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-dark font-sans selection:bg-accent/30 selection:text-dark">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex bg-dark border-l border-white/5 shadow-2xl fixed right-0 h-full w-64 flex-col p-6 z-40 text-white">
        <div className="flex flex-col items-center mb-10 pt-4">
          <Link to="/" className="flex items-center justify-center mb-4 transition-transform hover:scale-105 p-2">
            <img src="/adalatek.png" alt="عدالتك" className="h-10 w-auto object-contain brightness-0 invert drop-shadow-sm" />
          </Link>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={cn(
                  "flex items-center justify-start  gap-4 p-3.5 rounded-xl font-semibold transition-all group shrink-0",
                  isActive ? "bg-accent/20 text-accent" : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
              >
                <span className={cn("material-symbols-outlined transition-transform group-hover:scale-110", isActive && "filled")}>
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-4 mb-4">
          <Link to="/dashboard/cases" className="w-full bg-white text-dark font-bold py-3.5 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-md ">
            <span className="material-symbols-outlined">add</span>
            <span>فتح قضية</span>
          </Link>
        </div>

        <div>
          <button onClick={handleLogout} className="w-full flex items-center justify-start gap-4 p-3.5 rounded-xl font-semibold text-red-400 hover:bg-red-400/10 transition-colors group">
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">logout</span>
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:mr-64 flex flex-col min-h-screen relative w-full">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm w-full sticky top-0 z-30">
          <div className="flex  justify-between items-center w-full px-4 md:px-6 py-4">
            <div className="flex items-center md:hidden">
              <Link to="/" className="inline-block transition-transform hover:scale-105">
                <img src="/adalatek.png" alt="عدالتك" className="h-8 w-auto object-contain mix-blend-multiply" />
              </Link>
            </div>
            
            <div className="hidden md:block text-right">
              <h2 className="text-xl text-primary font-bold tracking-tight">
                {navItems.find(i => i.path === location.pathname || (i.path !== '/dashboard' && location.pathname.startsWith(i.path)))?.name || 'لوحة التحكم'}
              </h2>
            </div>
            
            <div className="flex justify-end items-center gap-3 md:gap-6 relative">
              <div className="hidden lg:flex items-center bg-gray-50 rounded-full px-5 py-2.5 border border-gray-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all w-72 ">
                <span className="material-symbols-outlined text-gray-400 ml-3">search</span>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في القضايا..." 
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (searchQuery.trim()) {
                        alert(`جاري البحث عن: ${searchQuery}`);
                        setSearchQuery('');
                      }
                    }
                  }}
                  className="bg-transparent border-none focus:ring-0 text-sm w-full text-right outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="flex  items-center gap-2 md:gap-3 relative">
                <button 
                  onClick={() => {
                    setIsNotificationDropdownOpen(!isNotificationDropdownOpen);
                    setIsProfileDropdownOpen(false);
                  }}
                  className="relative text-gray-500 hover:text-primary p-2 md:p-2.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px] md:text-[24px]">notifications</span>
                  <span className="absolute top-2 right-2 w-2 h-2 md:w-2.5 md:h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                </button>

                {isNotificationDropdownOpen && (
                  <div className="absolute top-full mt-2 left-0 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 text-right overflow-hidden">
                    <div className="bg-gray-50 p-3 border-b border-gray-100">
                      <h4 className="font-bold text-primary">الإشعارات</h4>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      <div className="p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                        <p className="text-sm font-semibold text-gray-800">تحديث حالة الجلسة</p>
                        <p className="text-xs text-gray-500 mt-1">تم تأجيل الجلسة الخاصة بنزاع العقار إلى يوم 15 أكتوبر.</p>
                        <p className="text-[10px] text-gray-400 mt-2">منذ ساعتين</p>
                      </div>
                      <div className="p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                        <p className="text-sm font-semibold text-gray-800">رد المحامي</p>
                        <p className="text-xs text-gray-500 mt-1">تلقيت رداً من المحامي عبد القادر بشأن الاستشارة.</p>
                        <p className="text-[10px] text-gray-400 mt-2">أمس</p>
                      </div>
                      <div className="p-3 hover:bg-gray-50 cursor-pointer">
                        <p className="text-sm font-semibold text-gray-800">مستند جديد</p>
                        <p className="text-xs text-gray-500 mt-1">تم إضافة "عقد إيجار" إلى قضيتك رقم 405.</p>
                        <p className="text-[10px] text-gray-400 mt-2">منذ 3 أيام</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div 
                className="flex items-center gap-3 md:gap-4 md:border-l md:border-gray-200 md:pl-6 cursor-pointer hover:bg-gray-50 p-1.5 md:p-2 rounded-xl transition-colors relative"
                onClick={() => {
                  setIsProfileDropdownOpen(!isProfileDropdownOpen);
                  setIsNotificationDropdownOpen(false);
                }}
              >
                <img src={userAvatar} alt="User" className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                <div className="hidden md:block text-right">
                  <p className="text-sm text-primary font-bold">{userName}</p>
                  <p className="text-xs text-gray-500">مواطن</p>
                </div>
                <span className={`material-symbols-outlined text-gray-400 hidden md:block transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`}>expand_more</span>
              
                {isProfileDropdownOpen && (
                  <div className="absolute top-full mt-2 left-0 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden text-right">
                    <div className="p-2">
                      <Link to="/dashboard/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-lg text-sm font-semibold text-gray-700 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">person</span>
                        الملف الشخصي
                      </Link>
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-500 rounded-lg text-sm font-semibold w-full text-right transition-colors mt-1">
                        <span className="material-symbols-outlined text-[18px]">logout</span>
                        تسجيل الخروج
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 pb-24 md:pb-8 flex-1 w-full overflow-x-hidden">
          <Outlet />
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 flex justify-around items-center py-2 px-2 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] pb-safe">
        {navItems.slice(0, 4).map(item => {
          const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          return (
            <Link key={item.path} to={item.path} className={cn("flex flex-col items-center p-2 rounded-xl transition-colors min-w-[64px]", isActive ? "text-primary font-bold bg-primary/5" : "text-gray-400 hover:bg-gray-50 hover:text-gray-600")}>
              <span className={cn("material-symbols-outlined mb-1 text-[24px]", isActive && "filled")}>{item.icon}</span>
              <span className="text-[10px] whitespace-nowrap">{item.name}</span>
            </Link>
          )
        })}
        <Link to="/dashboard/profile" className={cn("flex flex-col items-center p-2 rounded-xl transition-colors min-w-[64px]", location.pathname.startsWith('/dashboard/profile') ? "text-primary font-bold bg-primary/5" : "text-gray-400 hover:bg-gray-50 hover:text-gray-600")}>
          <span className={cn("material-symbols-outlined mb-1 text-[24px]", location.pathname.startsWith('/dashboard/profile') && "filled")}>menu</span>
          <span className="text-[10px] whitespace-nowrap">المزيد</span>
        </Link>
      </nav>
    </div>
  );
}
