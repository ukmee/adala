import React, { useState } from 'react';

export default function LegalLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('الكل');

  const documents = [
    { type: 'دستور', date: '2020-12-30', title: 'دستور الجمهورية الجزائرية الديمقراطية الشعبية 2020', desc: 'التعديل الدستوري الأخير المصادق عليه في استفتاء الفاتح من نوفمبر.' },
    { type: 'قانون مدني', date: '2007-05-13', title: 'الأمر رقم 75-58 المتضمن القانون المدني وتعديلاته', desc: 'القواعد العامة المنظمة للالتزامات والعقود والحقوق العينية.' },
    { type: 'قانون جنائي', date: '2024-02-15', title: 'تعديلات قانون العقوبات الجزائري 2024', desc: 'الأحكام المتعلقة بالجرائم ضد الأشخاص والأموال والعقوبات المقررة لها.' },
    { type: 'قانون تجاري', date: '2022-04-20', title: 'القانون التجاري المعدل', desc: 'التشريعات المنظمة للأعمال التجارية والشركات والسجل التجاري.' },
    { type: 'مرسوم تنفيذي', date: '2023-11-05', title: 'مرسوم تنفيذي يحدد شروط وكيفيات ممارسة نشاط استيراد المركبات', desc: 'التنظيم الجديد لقطاع استيراد السيارات الجديدة.' },
    { type: 'قانون أسرة', date: '2005-02-27', title: 'قانون الأسرة الجزائري رقم 84-11', desc: 'الأحكام المتعلقة بالزواج والطلاق والولاية والإرث.' }
  ];

  const filteredDocs = documents.filter(doc => 
    (activeFilter === 'الكل' || doc.type === activeFilter) &&
    (doc.title.includes(searchTerm) || doc.desc.includes(searchTerm))
  );

  return (
    <div className="flex flex-col gap-6 text-right">
      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-primary">المكتبة القانونية</h2>
        <div className="relative w-full">
          <input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text" 
            placeholder="ابحث في القوانين والمراسيم..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 md:px-5 md:py-4 pr-10 md:pr-12 text-right focus:outline-none focus:ring-2 focus:ring-primary shadow-inner text-sm md:text-lg min-w-0"
          />
          <span className="material-symbols-outlined absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px] md:text-[24px]">search</span>
        </div>
        <div className="flex gap-2 flex-wrap justify-end mt-1 md:mt-2">
          {['الكل', 'دستور', 'مرسوم تنفيذي', 'قانون جنائي', 'قانون مدني', 'قانون تجاري', 'قانون أسرة'].map((filter) => (
            <button 
              key={filter} 
              onClick={() => setActiveFilter(filter)}
              className={`px-3 md:px-4 py-1.5 rounded-full border text-xs md:text-sm font-semibold transition-colors ${activeFilter === filter ? 'bg-primary text-white border-primary shadow-sm' : 'border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-primary'}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredDocs.map((doc, i) => (
          <div key={i} className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 md:gap-4 text-right hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start ">
              <span className="bg-accent/20 text-yellow-800 text-[10px] md:text-xs px-2 py-1 rounded font-bold">{doc.type}</span>
              <span className="text-[10px] md:text-xs text-gray-400">{doc.date}</span>
            </div>
            <h3 className="text-base md:text-lg font-bold text-primary leading-snug">{doc.title}</h3>
            <p className="text-xs md:text-sm text-gray-500 line-clamp-2">{doc.desc}</p>
            
            <div className="mt-auto flex justify-start gap-2 pt-3 md:pt-4 border-t border-gray-50">
              <button 
                onClick={() => alert('جاري تحميل الوثيقة...')}
                className="flex-1 shrink-0 px-2 md:px-3 py-2 bg-gray-50 hover:bg-gray-100 text-primary text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 "
              >
                اقرأ
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">menu_book</span>
              </button>
              <button className="shrink-0 w-8 h-8 md:w-9 md:h-9 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-[16px] md:text-[18px]">bookmark</span>
              </button>
              <button className="shrink-0 w-8 h-8 md:w-9 md:h-9 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-[16px] md:text-[18px]">download</span>
              </button>
            </div>
            <button className="w-full mt-1 md:mt-2 py-2 border border-accent/50 text-yellow-700 bg-yellow-50 hover:bg-accent/20 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors ">
              اشرح بالذكاء الاصطناعي
              <span className="material-symbols-outlined text-[14px] md:text-[16px]">psychology</span>
            </button>
          </div>
        ))}
        {filteredDocs.length === 0 && (
          <div className="col-span-full py-12 text-center flex flex-col items-center justify-center bg-gray-50 border border-dashed border-gray-200 rounded-2xl">
            <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">find_in_page</span>
            <p className="text-gray-500 font-semibold">לא تم العثور على وثائق تطابق بحثك.</p>
          </div>
        )}
      </div>
    </div>
  );
}
