import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('personal');

  const userName = localStorage.getItem('fullName') || 'خديجة حيتالة';
  const userAvatar = localStorage.getItem('avatar') || '/hitala.png';
  const userAddress = localStorage.getItem('address') || 'المشرية - النعامة';
  const userEmail = localStorage.getItem('isAuthenticated') ? 'enter@adalatek.online' : 'khadija@adalatek.online';

  return (
    <div className="flex flex-col gap-6 text-right">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-2">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-end gap-6 ">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
              <img src={userAvatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-2 left-2 bg-primary text-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#11274F]">
              <span className="material-symbols-outlined text-[18px]">edit</span>
            </button>
          </div>
          
          <div className="text-center md:text-right pt-2 flex-1">
            <h2 className="text-3xl font-bold text-primary mb-1">{userName}</h2>
            <p className="text-gray-500 mb-4 flex justify-center md:justify-end items-center gap-2 ">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              حساب موثق - مواطن
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">نشط</span>
              <span className="bg-accent/20 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold border border-accent/20">خطة Premium</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg: gap-6">
        <div className="lg:w-1/4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24 text-right">
            {[
              { id: 'personal', label: 'المعلومات الشخصية', icon: 'person' },
              { id: 'security', label: 'الأمان وكلمة المرور', icon: 'lock' },
              { id: 'notifications', label: 'الإشعارات', icon: 'notifications' },
              { id: 'billing', label: 'الفواتير والاشتراكات', icon: 'receipt_long' },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center justify-end gap-3 p-4 transition-colors font-semibold border-r-4 text-right",
                  activeTab === tab.id 
                    ? "border-primary bg-primary/5 text-primary" 
                    : "border-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <span>{tab.label}</span>
                <span className="material-symbols-outlined">{tab.icon}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:w-3/4">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 text-right">
            
            {activeTab === 'personal' && (
              <div className="flex flex-col gap-6 animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-primary border-b border-gray-100 pb-4">المعلومات الشخصية</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">الاسم الكامل</label>
                    <input type="text" defaultValue={userName} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-right focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">رقم الهوية / الجواز</label>
                    <input type="text" defaultValue="1122334455" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-right focus:ring-2 focus:ring-primary focus:border-transparent outline-none" dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">البريد الإلكتروني</label>
                    <input type="email" defaultValue={userEmail} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-right focus:ring-2 focus:ring-primary focus:border-transparent outline-none" dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">رقم الهاتف</label>
                    <input type="tel" defaultValue="+213 555 123 456" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-right focus:ring-2 focus:ring-primary focus:border-transparent outline-none" dir="ltr" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">العنوان</label>
                    <input type="text" defaultValue={userAddress} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-right focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-4 border-t border-gray-100 pt-6">
                  <button className="px-6 py-2.5 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors">إلغاء</button>
                  <button 
                    onClick={() => alert('تم حفظ الإعدادات بنجاح')}
                    className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-[#11274F] transition-colors"
                  >
                    حفظ التغييرات
                  </button>
                </div>
              </div>
            )}

            {activeTab !== 'personal' && (
              <div className="py-12 flex flex-col items-center justify-center text-gray-400">
                <span className="material-symbols-outlined text-6xl mb-4 text-gray-200">construction</span>
                <p>قسم '{tabName(activeTab)}' قيد التطوير</p>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}

function tabName(id: string) {
  if (id === 'security') return 'الأمان وكلمة المرور';
  if (id === 'notifications') return 'الإشعارات';
  if (id === 'billing') return 'الفواتير والاشتراكات';
  return '';
}
