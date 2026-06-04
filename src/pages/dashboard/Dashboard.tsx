import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8 text-right">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="القضايا النشطة" value="2" icon="gavel" color="primary" />
        <StatCard title="الجلسات القادمة" value="1" icon="event" color="secondary" />
        <StatCard title="المستندات المحفوظة" value="12" icon="folder" color="accent" />
        <StatCard title="رسائل غير مقروءة" value="0" icon="mail" color="dark" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (takes 2 on lg) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Calendar Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-start">
            <div className="flex justify-between items-center w-full mb-6">
              <Link to="/dashboard/schedule" className="text-secondary text-sm font-semibold hover:underline">عرض الكل</Link>
              <h3 className="text-xl text-primary font-bold">جدول الأسبوع</h3>
            </div>
            
            <div className="grid grid-cols-5 gap-2 text-center w-full mb-6 border-b border-gray-100 pb-2">
              {['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'].map((day, i) => (
                <div key={day} className={cn("text-xs font-semibold pb-2", i === 2 ? "text-primary border-b-2 border-primary" : "text-gray-400")}>
                  {day}
                </div>
              ))}
            </div>

            <div className="w-full space-y-4">
              <ScheduleItem time="09:00 ص" title="جلسة استماع - القسم التجاري" location="محكمة سيدي امحمد" color="bg-secondary" />
              <ScheduleItem time="01:30 م" title="استشارة مع المحامي عبد القادر" location="أونلاين (Meet)" color="bg-primary" />
            </div>
          </div>

          {/* AI Banner */}
          <div className="bg-dark rounded-2xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-dark via-[#1B3A6B] to-[#0D7377] opacity-90"></div>
            
            <Link to="/dashboard/assistant" className="relative z-10 shrink-0 bg-white text-dark px-6 py-3 rounded-xl font-bold shadow-md hover:scale-105 transition-transform">
              بدء محادثة جديدة
            </Link>
            
            <div className="relative z-10 flex flex-col items-start mb-4 md:mb-0 text-right">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-3 text-white justify-end w-full ">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="material-symbols-outlined text-accent filled">psychology</span>
                </div>
                المساعد القانوني الذكي
              </h3>
              <p className="text-gray-300 text-sm">اسأل عن السوابق القضائية، حلل العقود، أو قم بصياغة مسودات قانونية بدقة.</p>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar equivalent) */}
        <div className="flex flex-col gap-6">
          
          {/* Activity Log */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex-1 flex flex-col items-start">
             <h3 className="text-xl text-primary font-bold mb-6">النشاط الأخير</h3>
             
             <div className="w-full relative border-r-2 border-gray-100 pr-5 space-y-6">
               <ActivityItem time="اليوم، 10:45 ص" title="تم رفع مستند 'عقد الإيجار.pdf'" desc="بواسطة: أنت" color="bg-secondary" />
               <ActivityItem time="أمس، 02:15 م" title="رد من المحامي فريد" desc="بشأن قضية رقم 298 (مجمع الأطلس)" color="bg-primary" />
               <ActivityItem time="منذ يومين" title="تحديث حالة الجلسة" desc="تأجيل إلى 15 الشهر القادم بمحكمة الحراش" color="bg-accent" />
             </div>
             
             <button className="w-full mt-auto pt-6 text-center text-sm font-semibold text-secondary hover:text-primary transition-colors">
               عرض سجل النشاطات
             </button>
          </div>

          {/* Legal News */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-start">
             <h3 className="text-xl text-primary font-bold mb-6">أخبار قانونية</h3>
             <div className="space-y-4 w-full text-right">
               <NewsItem tag="تحديث تشريعي" title="تعديلات جديدة على قانون الشركات التجارية لعام 2024" />
               <div className="h-px w-full bg-gray-100"></div>
               <NewsItem tag="جريدة رسمية" title="صدور مرسوم وزاري يخص الاستيراد والتصدير" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string, value: string, icon: string, color: 'primary' | 'secondary' | 'accent' | 'dark' }) {
  const colorMap = {
    primary: { bg: 'bg-primary', text: 'text-primary', lightBg: 'bg-[#1B3A6B]/10' },
    secondary: { bg: 'bg-secondary', text: 'text-secondary', lightBg: 'bg-[#0D7377]/10' },
    accent: { bg: 'bg-accent', text: 'text-accent', lightBg: 'bg-[#F4A827]/20' },
    dark: { bg: 'bg-dark', text: 'text-dark', lightBg: 'bg-[#0A1128]/10' },
  };
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group flex justify-between items-center hover:shadow-md transition-shadow"
    >
      <div className={`absolute top-0 right-0 w-1.5 h-full ${colorMap[color].bg}`}></div>
      <div className="text-right">
        <p className="text-xs text-gray-500 mb-1 font-semibold">{title}</p>
        <h3 className={`text-3xl font-black ${colorMap[color].text}`}>{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[color].lightBg}`}>
        <span className={`material-symbols-outlined text-[28px] ${colorMap[color].text} filled`}>{icon}</span>
      </div>
    </motion.div>
  );
}

function ScheduleItem({ time, title, location, color }: { time: string, title: string, location: string, color: string }) {
  return (
    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group  w-full text-right justify-between">
      <div className="w-16 shrink-0 pt-1">
        <p className="text-sm text-primary font-bold">{time}</p>
      </div>
      <div className="flex  gap-4 flex-1">
        <div className={`w-1 h-12 rounded-full ${color} opacity-80 group-hover:opacity-100`}></div>
        <div>
          <p className="font-semibold text-primary">{title}</p>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1  justify-end">
            <span className="material-symbols-outlined text-[14px]">location_on</span>
            {location}
          </p>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ time, title, desc, color }: { time: string, title: string, desc: string, color: string }) {
  return (
    <div className="relative cursor-pointer group text-right">
      <span className={`absolute -right-[27px] top-1.5 w-3 h-3 rounded-full ring-4 ring-white shadow-sm ${color} transition-transform group-hover:scale-125`}></span>
      <p className="text-xs text-gray-400 mb-1">{time}</p>
      <p className="text-sm font-semibold text-primary">{title}</p>
      <p className="text-xs text-gray-500 mt-1">{desc}</p>
    </div>
  );
}

function NewsItem({ tag, title }: { tag: string, title: string }) {
  return (
    <a href="#" className="block group">
      <p className="text-xs text-secondary mb-1 font-semibold">{tag}</p>
      <p className="text-sm font-bold text-primary group-hover:text-secondary transition-colors leading-relaxed">{title}</p>
    </a>
  );
}
