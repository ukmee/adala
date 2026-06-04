import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export default function Lawyers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('الكل');

  const lawyers = [
    { id: 1, name: 'عبد القادر بن يمينة', specialty: 'القانون التجاري', location: 'الجزائر العاصمة', rating: 4.9, cases: 120, img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 2, name: 'ليلى بومعزة', specialty: 'الأحوال الشخصية', location: 'وهران', rating: 4.8, cases: 85, img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80', status: 'مشغول' },
    { id: 3, name: 'طاهر قادري', specialty: 'القانون الإداري', location: 'قسنطينة', rating: 4.7, cases: 154, img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 4, name: 'نسيمة آيت منصور', specialty: 'القانون الجنائي', location: 'بجاية', rating: 4.9, cases: 210, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 5, name: 'رضا بن علي', specialty: 'النزاعات العقارية', location: 'تلمسان', rating: 4.5, cases: 64, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80', status: 'في المحكمة' },
    { id: 6, name: 'حنان خضري', specialty: 'قانون الشركات', location: 'سطيف', rating: 4.6, cases: 92, img: 'https://images.unsplash.com/photo-1598550874175-4d0ef43ce418?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 7, name: 'فريد مرابط', specialty: 'القانون التجاري', location: 'البليدة', rating: 4.8, cases: 110, img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 8, name: 'خالد ديب', specialty: 'القانون الجنائي', location: 'عنابة', rating: 4.7, cases: 175, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80', status: 'مشغول' },
    { id: 9, name: 'مريم بن شريفة', specialty: 'الأحوال الشخصية', location: 'مستغانم', rating: 4.9, cases: 140, img: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80', status: 'متاح' },
    { id: 10, name: 'سليم مزيان', specialty: 'النزاعات العقارية', location: 'تيزي وزو', rating: 4.4, cases: 42, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80', status: 'متاح' }
  ];

  const specialties = ['الكل', 'القانون التجاري', 'الأحوال الشخصية', 'القانون الإداري', 'القانون الجنائي', 'النزاعات العقارية', 'قانون الشركات'];

  const filteredLawyers = lawyers.filter(l => 
    (specialtyFilter === 'الكل' || l.specialty === specialtyFilter) &&
    (l.name.includes(searchTerm) || l.specialty.includes(searchTerm) || l.location.includes(searchTerm))
  );

  return (
    <div className="flex flex-col gap-6 text-right">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-primary">دليل المحامين</h2>
        <p className="text-gray-500 text-sm">ابحث عن المحامي المناسب لقضيتك وتواصل معه مباشرة</p>
        
        <div className="flex flex-col md:flex-row gap-4 mt-2">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="ابحث بالاسم، التخصص، أو المدينة..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 pr-12 text-right focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
            />
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          </div>
        </div>
        
        <div className="flex gap-2 flex-wrap justify-end mt-2">
          {specialties.map(spec => (
            <button 
              key={spec} 
              onClick={() => setSpecialtyFilter(spec)}
              className={cn(
                "px-4 py-1.5 rounded-full border text-sm font-semibold transition-colors",
                specialtyFilter === spec 
                  ? "bg-primary text-white border-primary shadow-sm" 
                  : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
              )}>
              {spec}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredLawyers.map((lawyer, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.05 }}
            key={lawyer.id} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-all group"
          >
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full border-2 border-gray-100 p-1 bg-white shadow-sm z-10 relative">
                <img src={lawyer.img} alt={lawyer.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <span className={cn(
                "absolute bottom-0 left-2 w-4 h-4 rounded-full border-2 border-white z-20",
                lawyer.status === 'متاح' ? "bg-green-500" : lawyer.status === 'مشغول' ? "bg-yellow-500" : "bg-red-500"
              )}></span>
            </div>
            
            <h3 className="text-xl font-bold text-primary">{lawyer.name}</h3>
            <p className="text-accent text-sm font-semibold mt-1 mb-3">{lawyer.specialty}</p>
            
            <div className="flex items-center justify-center gap-1 bg-gray-50 px-3 py-1.5 rounded-full text-xs text-gray-600 border border-gray-100 w-fit cursor-default  mb-4">
              <span className="material-symbols-outlined text-[14px] text-gray-400">location_on</span>
              {lawyer.location}
            </div>

            <div className="grid grid-cols-2 w-full gap-4 border-t border-b border-gray-50 py-3 mb-4 mt-2">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-yellow-500 ">
                  <span className="font-bold text-dark">{lawyer.rating}</span>
                  <span className="material-symbols-outlined text-[16px] filled">star</span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase mt-1">التقييم</p>
              </div>
              <div className="text-center border-r border-gray-100">
                <div className="font-bold text-dark flex justify-center items-center gap-1 ">
                  {lawyer.cases} 
                  <span className="material-symbols-outlined text-[16px] text-primary">gavel</span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase mt-1">قضية</p>
              </div>
            </div>

            <div className="flex gap-2 w-full">
              <button className="flex-1 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-[#11274F] transition-colors shadow-sm">
                طلب استشارة
              </button>
              <button className="w-11 h-11 shrink-0 bg-gray-50 border border-gray-200 text-primary rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors">
                <span className="material-symbols-outlined">chat</span>
              </button>
            </div>
          </motion.div>
        ))}
        
        {filteredLawyers.length === 0 && (
          <div className="col-span-full py-12 text-center flex flex-col items-center justify-center bg-gray-50 border border-dashed border-gray-200 rounded-2xl">
            <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">person_search</span>
            <p className="text-gray-500 font-semibold">לא تم العثور على محامٍ يطابق معايير البحث.</p>
            <p className="text-sm text-gray-400 mt-1">جرب تغيير الكلمات المفتاحية أو التخصص.</p>
          </div>
        )}
      </div>
    </div>
  );
}
