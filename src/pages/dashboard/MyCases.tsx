import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function MyCases() {
  const [cases, setCases] = useState([
    { id: '#2024/405', subject: 'نزاع عقاري - ورثة بن يلس', court: 'محكمة سيدي امحمد الابتدائية', status: 'جلسة مستمرة', date: '12 أكتوبر 2024', statusColor: 'bg-green-100 text-green-700', inactive: false },
    { id: '#2024/298', subject: 'قضية تجارية - مجمع الأطلس', court: 'القطب الجزائي الاقتصادي والمالي', status: 'قيد المراجعة', date: 'غير محدد بعد', statusColor: 'bg-yellow-100 text-yellow-700', inactive: false },
    { id: '#2024/115', subject: 'قضية طلاق وتعويض', court: 'محكمة الحراش - قسم شؤون الأسرة', status: 'جلسة مستمرة', date: '25 أكتوبر 2024', statusColor: 'bg-green-100 text-green-700', inactive: false },
    { id: '#2023/112', subject: 'مخالفة مرورية - رخصة السياقة', court: 'مجلس قضاء البليدة', status: 'مغلقة', date: '-', statusColor: 'bg-gray-200 text-gray-600', inactive: true },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCase, setNewCase] = useState({ subject: '', court: '' });

  const handleAddCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCase.subject || !newCase.court) return;

    const addedCase = {
      id: `#2024/${Math.floor(Math.random() * 900) + 100}`,
      subject: newCase.subject,
      court: newCase.court,
      status: 'مسجلة حديثاً',
      date: 'غير محدد بعد',
      statusColor: 'bg-blue-100 text-blue-700',
      inactive: false
    };

    setCases([addedCase, ...cases]);
    setNewCase({ subject: '', court: '' });
    setIsAddModalOpen(false);
  };

  const activeCasesCount = cases.filter(c => !c.inactive).length;
  const inactiveCasesCount = cases.filter(c => c.inactive).length;

  return (
    <div className="flex flex-col gap-6 text-right relative">
      <div className="flex flex-col sm: justify-between items-center bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-primary w-full sm:w-auto text-right">قضاياي</h2>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#11274F] transition-colors shadow-md "
        >
          <span className="material-symbols-outlined">add</span>
          إضافة قضية جديدة
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden w-full max-w-full">
        <div className="p-3 md:p-4 border-b border-gray-100 flex gap-2 justify-end bg-gray-50/50 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap scrollbar-hide ">
          <button className="px-4 md:px-5 py-2 bg-primary text-white text-xs md:text-sm font-semibold rounded-full shadow-sm shrink-0">الكل ({cases.length})</button>
          <button className="px-4 md:px-5 py-2 bg-white text-gray-600 border border-gray-200 text-xs md:text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors shrink-0">نشطة ({activeCasesCount})</button>
          <button className="px-4 md:px-5 py-2 bg-white text-gray-600 border border-gray-200 text-xs md:text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors shrink-0">منتهية ({inactiveCasesCount})</button>
        </div>
        
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto" dir="rtl">
          <table className="w-full text-right border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-gray-500 font-semibold text-sm">
                <th className="p-4 whitespace-nowrap">رقم الملف</th>
                <th className="p-4 whitespace-nowrap">الموضوع</th>
                <th className="p-4 whitespace-nowrap">المحكمة</th>
                <th className="p-4 whitespace-nowrap">الحالة</th>
                <th className="p-4 whitespace-nowrap">تاريخ الجلسة القادمة</th>
                <th className="p-4 rounded-tl-xl text-center">إجراء</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {cases.map((caseItem, index) => (
                <tr key={index} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors font-medium ${caseItem.inactive ? 'text-gray-500 opacity-70' : ''}`}>
                  <td className="p-4 text-gray-500">{caseItem.id}</td>
                  <td className={`p-4 font-bold ${caseItem.inactive ? 'text-gray-500' : 'text-primary'}`}>{caseItem.subject}</td>
                  <td className="p-4">{caseItem.court}</td>
                  <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${caseItem.statusColor}`}>{caseItem.status}</span></td>
                  <td className={`p-4 ${caseItem.date === 'غير محدد بعد' ? 'text-gray-400' : ''}`}>{caseItem.date}</td>
                  <td className="p-4 text-center">
                    <button className={`${caseItem.inactive ? 'text-gray-400' : 'text-secondary'} hover:text-primary transition-colors bg-gray-100 p-2 rounded-lg hover:bg-gray-200`}>
                      <span className="material-symbols-outlined text-[20px]">visibility</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="md:hidden flex flex-col w-full divide-y divide-gray-100">
          {cases.map((caseItem, i) => (
            <div key={i} className={`p-4 flex flex-col gap-3 ${caseItem.inactive ? 'opacity-70' : ''}`}>
              <div className="flex justify-between items-start ">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${caseItem.statusColor}`}>{caseItem.status}</span>
                <span className="text-xs font-mono text-gray-500">{caseItem.id}</span>
              </div>
              <div>
                <h3 className={`font-bold mb-1 ${caseItem.inactive ? 'text-gray-500' : 'text-primary'}`}>{caseItem.subject}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1  justify-end">
                  <span className="material-symbols-outlined text-[14px]">account_balance</span>
                  {caseItem.court}
                </p>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-50 ">
                <p className="text-xs text-gray-500 flex items-center gap-1 ">
                  <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                  {caseItem.date}
                </p>
                <button className={`hover:text-primary transition-colors bg-gray-100 p-2 rounded-lg hover:bg-gray-200 text-xs font-semibold flex items-center gap-1 ${caseItem.inactive ? 'text-gray-500' : 'text-secondary'}`}>
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  التفاصيل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-200">
                  <span className="material-symbols-outlined">close</span>
                </button>
                <h3 className="text-xl font-bold text-primary">إضافة قضية جديدة</h3>
              </div>
              
              <form onSubmit={handleAddCase} className="p-6 flex flex-col gap-5 text-right">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">موضوع القضية</label>
                  <input 
                    type="text" 
                    value={newCase.subject}
                    onChange={(e) => setNewCase({...newCase, subject: e.target.value})}
                    placeholder="مثال: قضية تجارية - مجمع الأطلس"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-right"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">المحكمة المختصة</label>
                  <input 
                    type="text" 
                    value={newCase.court}
                    onChange={(e) => setNewCase({...newCase, court: e.target.value})}
                    placeholder="مثال: محكمة سيدي امحمد الابتدائية"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-right"
                    required
                  />
                </div>
                
                <div className="pt-4 flex gap-3 pb-2">
                  <button type="submit" className="flex-1 bg-primary text-white py-3.5 rounded-xl font-bold shadow-md hover:bg-[#11274F] transition-all flex justify-center items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">save</span>
                    حفظ القضية
                  </button>
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-6 bg-gray-100 text-gray-600 py-3.5 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                    إلغاء
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
