import React from 'react';
import { motion } from 'motion/react';

export default function Corporate() {
  const services = [
    { title: 'تأسيس الشركات', desc: 'كل ما تحتاجه لتأسيس شركتك من مستندات وإجراءات قانونية مطابقة.', icon: 'domain_add' },
    { title: 'صياغة العقود', desc: 'مراجعة وصياغة جميع أنواع العقود التجارية وعقود العمل.', icon: 'contract' },
    { title: 'العلامات التجارية', desc: 'حماية هويتك التجارية وتسجيل براءات الاختراع.', icon: 'verified' },
    { title: 'الاستشارات الضريبية', desc: 'توجيه قانوني للتعامل مع الضرائب والتدقيق المالي.', icon: 'account_balance' },
    { title: 'حوكمة الشركات', desc: 'بناء نظام حوكمة داخلي يضمن الاستقرار والنمو لشركتك.', icon: 'corporate_fare' },
    { title: 'تسوية النزاعات', desc: 'تمثيل قانوني للشركات في المنازعات والتحكيم التجاري.', icon: 'gavel' }
  ];

  return (
    <div className="flex flex-col gap-6 text-right">
      <div className="bg-[#1B3A6B] p-8 rounded-2xl shadow-sm border border-[#11274F] flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 text-right mb-6 md:mb-0 max-w-xl">
          <h2 className="text-3xl font-bold mb-2">خدمات الشركات B2B</h2>
          <p className="text-gray-300">نقدم حلولاً قانونية متكاملة مصممة خصيصاً للشركات الناشئة والكبرى لضمان الامتثال والنمو المستدام.</p>
        </div>
        
        <div className="relative z-10">
          <button className="bg-accent text-dark px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-yellow-500 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            <span className="material-symbols-outlined">headset_mic</span>
            طلب استشارة شركة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
        {services.map((service, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-accent/40 transition-all hover:shadow-md group flex flex-col"
          >
            <div className="w-14 h-14 bg-gray-50 text-secondary rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-3xl">{service.icon}</span>
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.desc}</p>
            <button className="text-accent font-bold mt-4 flex items-center gap-1 hover:text-primary transition-colors  w-fit self-end text-sm">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              المزيد من التفاصيل
            </button>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-2">
        <h3 className="text-xl font-bold text-primary mb-6">شركاؤنا في النجاح</h3>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-2xl font-black font-sans uppercase">Cevital Group</span>
          <span className="text-2xl font-black font-serif italic">Condor Elec</span>
          <span className="text-2xl font-black opacity-80">SONATRACH B2B</span>
          <span className="text-2xl font-black font-mono">Yassir Alg</span>
          <span className="text-2xl font-black">Ooredoo DZ</span>
        </div>
      </div>
    </div>
  );
}
