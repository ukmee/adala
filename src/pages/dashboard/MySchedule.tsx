import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export default function MySchedule() {
  const [currentWeek] = useState(['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس']);
  
  const schedules = [
    { id: 1, type: 'جلسة', title: 'جلسة استماع - المحكمة التجارية', time: '09:00 ص', date: 'الإثنين 12 أكتوبر', location: 'محكمة سيدي امحمد', status: 'upcoming', notes: 'يرجى إحضار الملف الأصلي للعقد' },
    { id: 2, type: 'استشارة', title: 'استشارة مع المحامي أحمد', time: '01:30 م', date: 'الثلاثاء 13 أكتوبر', location: 'اونلاين - Google Meet', status: 'upcoming', notes: 'نقاش حول بنود الشراكة' },
    { id: 3, type: 'مراجعة', title: 'مراجعة عقد الإيجار', time: '10:00 ص', date: 'الخميس 15 أكتوبر', location: 'مكتب الشركة', status: 'pending', notes: 'التوقيع النهائي' },
    { id: 4, type: 'جلسة', title: 'جلسة نطق بالحكم', time: '08:30 ص', date: 'الأحد 4 أكتوبر', location: 'محكمة الجيزة', status: 'completed', notes: 'تم النطق لصالحنا' }
  ];

  return (
    <div className="flex flex-col gap-6 text-right">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 ">
        <div>
          <h2 className="text-2xl font-bold text-primary">المواعيد والجدول الزمني</h2>
          <p className="text-gray-500 text-sm mt-1">تابع جلساتك واستشاراتك القادمة</p>
        </div>
        <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#11274F] transition-colors shadow-md ">
          <span className="material-symbols-outlined">add</span>
          إضافة موعد
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6 ">
              <h3 className="text-xl font-bold text-primary">أجندة هذا الأسبوع</h3>
              <div className="flex gap-2">
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-5 gap-4 border-b border-gray-100 pb-4 mb-4">
              {currentWeek.map((day, idx) => (
                <div key={idx} className={cn(
                  "p-3 text-center rounded-xl transition-all cursor-pointer",
                  idx === 1 ? "bg-accent/10 border border-accent/20" : "hover:bg-gray-50"
                )}>
                  <p className={cn("text-xs font-bold mb-1", idx === 1 ? "text-accent" : "text-gray-500")}>{day}</p>
                  <p className={cn("text-lg font-black", idx === 1 ? "text-primary" : "text-gray-800")}>{11 + idx}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="font-bold text-gray-500 text-sm">مواعيد يوم الإثنين 12 أكتوبر</h4>
              {schedules.filter(s => s.status === 'upcoming').map((item) => (
                <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} key={item.id} className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start justify-between  hover:border-gray-200 transition-colors group cursor-pointer">
                  <div className="flex items-start gap-4  text-right">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                      item.type === 'جلسة' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                    )}>
                      <span className="material-symbols-outlined">{item.type === 'جلسة' ? 'gavel' : 'handshake'}</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-primary">{item.title}</h5>
                      <div className="flex gap-4 mt-2 text-xs text-gray-500 ">
                        <span className="flex items-center gap-1 ">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>
                          {item.time}
                        </span>
                        <span className="flex items-center gap-1 ">
                          <span className="material-symbols-outlined text-[14px]">location_on</span>
                          {item.location}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-2 bg-white px-2 py-1 rounded inline-block border border-gray-100 shadow-sm">{item.notes}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </motion.div>
              ))}
              {schedules.filter(s => s.status === 'upcoming').length === 0 && (
                <div className="p-8 text-center text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  لا توجد مواعيد متبقية في هذا اليوم
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex-1 text-right">
             <h3 className="text-xl font-bold text-primary mb-6">قائمة المهام</h3>
             <div className="space-y-3">
               {[
                 { text: "تحضير مرافعة قضية النزاع العقاري", done: false },
                 { text: "دفع رسوم المحكمة", done: true },
                 { text: "توقيع التوكيل للمحامي", done: false }
               ].map((task, i) => (
                 <label key={i} className="flex items-center justify-end gap-3 p-3 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                   <span className={cn("text-sm", task.done ? "line-through text-gray-400" : "text-gray-700")}>{task.text}</span>
                   <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent" defaultChecked={task.done} />
                 </label>
               ))}
             </div>
             
             <button className="mt-6 w-full py-3 border border-dashed border-gray-300 rounded-xl text-gray-500 hover:text-primary hover:border-primary hover:bg-gray-50 transition-colors text-sm font-bold flex items-center justify-center gap-2 ">
               <span className="material-symbols-outlined text-[18px]">add_task</span>
               مهمة جديدة
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
