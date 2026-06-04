import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-dark text-surface min-h-screen font-sans selection:bg-accent selection:text-dark">
      {/* Navbar */}
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled || isMobileMenuOpen ? "bg-dark/95 backdrop-blur-md border-b border-white/10 shadow-lg py-4" : "bg-transparent py-4 md:py-6"
      )}>
        <div className="max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="transition-transform hover:scale-105">
              <img src="/adalatek.png" alt="عدالتك" className="h-8 md:h-10 w-auto object-contain brightness-0 invert" />
            </Link>
          </div>
          
          <div className="hidden md:flex gap-8">
            <a href="#" className="text-accent border-b-2 border-accent pb-1 font-bold text-base">الرئيسية</a>
            <a href="#services" className="text-gray-300 hover:text-white transition-colors text-base pb-1 border-b-2 border-transparent hover:border-white/50">الخدمات</a>
            <a href="#lawyers" className="text-gray-300 hover:text-white transition-colors text-base pb-1 border-b-2 border-transparent hover:border-white/50">المحامون</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors text-base pb-1 border-b-2 border-transparent hover:border-white/50">الأسعار</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/auth" className="px-6 py-2.5 rounded-full bg-accent text-dark font-bold hover:bg-yellow-500 transition-colors">
              سجل مجاناً
            </Link>
            <Link to="/auth" className="px-6 py-2.5 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors">
              دخول
            </Link>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-accent transition-colors p-2"
          >
            <span className="material-symbols-outlined text-3xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-white/10 mt-4 bg-dark/95 backdrop-blur-md"
            >
              <div className="flex flex-col p-4 text-right gap-4">
                <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-accent font-bold py-2">الرئيسية</a>
                <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-white py-2">الخدمات</a>
                <a href="#lawyers" onClick={() => setIsMobileMenuOpen(false)} className="text-white py-2">المحامون</a>
                <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-white py-2">الأسعار</a>
                <div className="w-full h-px bg-white/10 my-2"></div>
                <Link onClick={() => setIsMobileMenuOpen(false)} to="/auth" className="w-full text-center px-6 py-3 rounded-xl bg-accent text-dark font-bold">
                  سجل مجاناً
                </Link>
                <Link onClick={() => setIsMobileMenuOpen(false)} to="/auth" className="w-full text-center px-6 py-3 rounded-xl border border-white/30 text-white font-medium">
                  تسجيل الدخول
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-dark via-[#0B1536] to-dark text-right">
        {/* Abstract glowing elements */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-accent/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-blue-900/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 flex flex-col items-start text-right w-full"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs md:text-sm font-semibold mb-4 md:mb-6 tracking-wider">
              المنصة القانونية الرائدة
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-8 leading-[1.2] text-white w-full">حقوقك في يدك</h1>
            <p className="text-lg md:text-xl mb-8 md:mb-10 text-gray-300 leading-relaxed font-light max-w-xl">
              منصة رقمية ذكية تربطك بالمحامين وتساعدك على فهم قوانينك بسلاسة واحترافية وبأعلى معايير الأمان والخصوصية.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-5 justify-start w-full">
              <Link to="/auth" className="px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto text-center rounded-xl bg-accent text-dark font-bold text-base md:text-lg hover:bg-yellow-500 shadow-[0_0_20px_rgba(244,168,39,0.3)] transition-all">
                ابدأ مجاناً الآن
              </Link>
              <button onClick={() => setIsVideoModalOpen(true)} className="px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto text-center rounded-xl border border-white/20 text-white font-semibold text-base md:text-lg hover:bg-white/10 transition-colors backdrop-blur-sm cursor-pointer">
                شاهد كيف تعمل
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 flex items-center justify-center relative perspective-1000 w-full"
          >
            <div className="relative w-full aspect-video bg-white/5 rounded-2xl p-1.5 md:p-2 border border-accent/20 shadow-2xl backdrop-blur-sm group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent z-10 pointer-events-none"></div>
              <img 
                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80" 
                alt="Dashboard" 
                className="w-full h-full object-cover rounded-xl opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity group-hover:mix-blend-normal"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-[#080d1e] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">خدماتنا المتميزة</h2>
            <div className="w-16 md:w-24 h-1 bg-accent mx-auto rounded-full opacity-80"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ServiceCard icon="menu_book" title="المكتبة القانونية" desc="الوصول إلى آلاف الوثائق والقوانين بكل سهولة واحترافية." delay={0.1} />
            <ServiceCard icon="psychology" title="المساعد الذكي" desc="استشارات سريعة ودقيقة مدعومة بأحدث تقنيات الذكاء الاصطناعي." delay={0.2} />
            <ServiceCard icon="person_search" title="دليل المحامين" desc="ابحث عن نخبة المحامين المتخصصين بدقة وعناية لقضيتك." delay={0.3} />
            <ServiceCard icon="gavel" title="متابعة القضايا" desc="نظام متكامل لتتبع سير قضاياك وتلقي الإشعارات اللحظية." delay={0.4} />
            <ServiceCard icon="domain" title="خدمات الشركات B2B" desc="حلول متكاملة مصممة خصيصاً للشركات وإدارة الشؤون القانونية." delay={0.5} />
            <ServiceCard icon="newspaper" title="أخبار قانونية" desc="ابق على اطلاع دائم بآخر المستجدات والتعديلات التشريعية." delay={0.6} />
          </div>
        </div>
      </section>
      
      {/* How it works */}
      <section className="py-16 md:py-24 bg-dark text-right">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
           <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">كيف تعمل المنصة؟</h2>
            <div className="w-16 md:w-24 h-1 bg-accent mx-auto rounded-full opacity-80"></div>
          </div>
          <div className="flex flex-col md:flex-row gap-8 md:gap-4 items-center justify-between relative max-w-4xl mx-auto">
            <Step number="1" title="سجّل حسابك" desc="عملية تسجيل سريعة في أقل من دقيقة" />
            <div className="hidden md:block flex-1 h-px bg-gradient-to-l from-accent/50 to-transparent"></div>
            <Step number="2" title="ابحث أو استشر" desc="اختر محاميك المفضل أو اسأل الذكاء الاصطناعي" />
            <div className="hidden md:block flex-1 h-px bg-gradient-to-l from-accent/50 to-transparent"></div>
            <Step number="3" title="تابع قضاياك" desc="إدارة كاملة لقضاياك من لوحة تحكم واحدة" />
          </div>
        </div>
      </section>

      {/* Lawyers Preview */}
      <section id="lawyers" className="py-16 md:py-24 bg-[#080d1e] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-12 text-right">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">تعرف على محامينا</h2>
            <div className="w-16 md:w-24 h-1 bg-accent mx-auto rounded-full opacity-80"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            <LawyerCard name="أحمد محمد" spec="القانون التجاري" loc="الجزائر العاصمة" rating="4.9" img="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&h=256&q=80" />
            <LawyerCard name="سارة كريم" spec="الأحوال الشخصية" loc="وهران" rating="4.8" img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80" />
            <LawyerCard name="ياسين عمر" spec="القانون الإداري" loc="قسنطينة" rating="4.7" img="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80" />
          </div>
          <div className="mt-10 md:mt-12 text-center">
            <Link to="/auth" className="px-8 py-3 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors inline-block w-full sm:w-auto">عرض جميع المحامين</Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-24 bg-dark text-right">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">باقات الاشتراك</h2>
            <div className="w-16 md:w-24 h-1 bg-accent mx-auto rounded-full opacity-80"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-center max-w-6xl mx-auto">
            <PricingCard title="مجاني" price="0 دج" features={["بحث قانوني", "معلومات أساسية", "تنبيهات"]} />
            <PricingCard title="Premium" price="2000 دج / شهر" popular features={["استشارات مع محامين", "متابعة قضايا", "مساعد ذكاء اصطناعي", "كل ميزات المجاني"]} />
            <PricingCard title="B2B للشركات" price="مخصص" features={["تعدد مستخدمين", "تقارير دقيقة", "دعم فني مخصص", "إدارة عقود متكاملة"]} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050810] pt-12 md:pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 text-right mb-10 md:mb-12">
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
             <div className="flex items-center justify-start mb-6">
              <div className="bg-white/90 p-1.5 rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-transform hover:scale-105 inline-block">
                <img src="/adalatek.png" alt="عدالتك" className="h-8 md:h-10 w-auto object-contain mix-blend-multiply drop-shadow-sm" />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6">المنصة الأولى للخدمات القانونية، تربطك بنخبة من المحامين والمستشارين.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-accent transition-colors">الرئيسية</Link></li>
              <li><Link to="/auth" className="hover:text-accent transition-colors">دخول / تسجيل</Link></li>
              <li><a href="#lawyers" className="hover:text-accent transition-colors">المحامون</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">خدماتنا</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/dashboard/library" className="hover:text-accent transition-colors cursor-pointer">المكتبة القانونية</Link></li>
              <li><Link to="/dashboard/assistant" className="hover:text-accent transition-colors cursor-pointer">المساعد الذكي</Link></li>
              <li><Link to="/dashboard/corporate" className="hover:text-accent transition-colors cursor-pointer">خدمات الشركات</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex justify-start gap-2 items-center"><span dir="ltr">support@adalatek.com</span><span className="material-symbols-outlined text-[18px]">mail</span></li>
              <li className="flex justify-start gap-2 items-center"><span dir="ltr">+213 123 456 789</span><span className="material-symbols-outlined text-[18px]">call</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4 md:gap-0">
          <p>© 2026 عدالتك. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6 items-center">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">شروط الاستخدام</Link>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-dark border border-white/10 rounded-2xl w-full max-w-4xl p-2 relative shadow-2xl">
            <button onClick={() => setIsVideoModalOpen(false)} className="absolute -top-12 md:-top-16 right-0 text-white hover:text-accent transition-colors font-bold z-50 flex items-center gap-2 border border-white/20 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20">
              <span className="material-symbols-outlined text-[20px]">close</span>
              إغلاق
            </button>
            <div className="aspect-video bg-black rounded-xl overflow-hidden flex items-center justify-center relative shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 to-black/80 opacity-60"></div>
              <div className="text-center z-10 p-6">
                 <span className="material-symbols-outlined text-5xl md:text-6xl text-accent mb-4 block drop-shadow-lg">play_circle</span>
                 <p className="text-white font-semibold text-base md:text-lg">قريباً.. فيديو توضيحي لكيفية عمل المنصة</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ServiceCard({ icon, title, desc, delay }: { icon: string, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay * 0.5 }} // Faster on mobile
      className="bg-[#0b1226] p-6 md:p-8 rounded-2xl border border-white/5 hover:border-accent/40 transition-all duration-300 group hover:-translate-y-2 text-right relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-[100px] -z-10 group-hover:bg-accent/10 transition-colors"></div>
      <span className="material-symbols-outlined text-accent text-3xl md:text-4xl mb-4 md:mb-6 block drop-shadow-md">{icon}</span>
      <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-center text-center w-full max-w-[280px] relative z-10 bg-dark p-4 rounded-xl">
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#0b1226] border-2 border-accent text-accent flex items-center justify-center text-xl md:text-2xl font-bold mb-3 md:mb-4 shadow-[0_0_15px_rgba(244,168,39,0.2)]">
        {number}
      </div>
      <h3 className="text-white font-bold text-base md:text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-xs md:text-sm">{desc}</p>
    </div>
  );
}

function LawyerCard({ name, spec, loc, rating, img }: { name: string, spec: string, loc: string, rating: string, img: string }) {
  return (
    <div className="bg-[#0b1226] p-5 md:p-6 rounded-2xl border border-white/5 hover:border-accent/40 transition-all duration-300 group hover:-translate-y-2 text-right relative overflow-hidden flex flex-col items-center text-center">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-4 border-2 border-accent/50 p-1 relative">
        <img src={img} alt={name} className="w-full h-full object-cover rounded-full" />
      </div>
      <h3 className="text-lg md:text-xl font-bold text-white mb-1">{name}</h3>
      <p className="text-accent text-xs md:text-sm mb-3 font-semibold">{spec}</p>
      
      <div className="flex justify-center gap-4 w-full mt-2 pt-4 border-t border-white/5 text-gray-400 text-xs md:text-sm">
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span>
          <span>{loc}</span>
        </div>
        <div className="flex items-center gap-1 text-yellow-500">
          <span className="material-symbols-outlined text-[14px] md:text-[16px] filled">star</span>
          <span className="text-white">{rating}</span>
        </div>
      </div>
    </div>
  );
}

function PricingCard({ title, price, features, popular }: { title: string, price: string, features: string[], popular?: boolean }) {
  return (
    <div className={cn(
      "p-6 md:p-8 rounded-3xl relative overflow-hidden text-right border transition-all duration-300 hover:-translate-y-2 flex flex-col h-full",
      popular ? "bg-[#1B3A6B] border-accent shadow-[0_0_30px_rgba(244,168,39,0.15)] md:transform md:scale-105 z-10" : "bg-[#0b1226] border-white/10 hover:border-white/20 z-0"
    )}>
      {popular && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-bl-full -z-0"></div>
      )}
      {popular && (
        <span className="absolute top-4 left-4 bg-accent text-dark text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">الأكثر طلباً</span>
      )}
      
      <div className="relative z-10 mb-6 md:mb-8">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h3>
        <div className="flex items-end justify-start gap-1">
          <span className="text-3xl md:text-4xl font-black text-white">{price}</span>
          {price !== 'مخصص' && price !== '0 دج' && <span className="text-gray-400 mb-1 text-xs md:text-sm">/ شهرياً</span>}
        </div>
      </div>
      
      <ul className="relative z-10 space-y-3 md:space-y-4 mb-6 md:mb-8 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-center justify-start gap-2 md:gap-3 text-gray-300 text-xs md:text-sm">
            <span className="material-symbols-outlined text-green-400 text-[16px] md:text-[18px]">check_circle</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      
      <button className={cn(
        "relative z-10 w-full py-3 md:py-4 rounded-xl font-bold transition-all shadow-md text-sm md:text-base",
        popular ? "bg-accent text-dark hover:bg-yellow-500" : "bg-white/10 text-white hover:bg-white/20"
      )}>
        اشترك الآن
      </button>
    </div>
  );
}