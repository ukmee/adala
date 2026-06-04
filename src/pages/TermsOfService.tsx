import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <div className="bg-dark text-surface min-h-screen font-sans selection:bg-accent selection:text-dark">
      <nav className="bg-dark/95 backdrop-blur-md border-b border-white/10 shadow-lg py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex  justify-between items-center">
          <Link to="/" className="flex items-center transition-transform hover:scale-105">
            <img src="/adalatek.png" alt="عدالتك" className="h-10 w-auto object-contain brightness-0 invert drop-shadow-sm" />
          </Link>
          <Link to="/" className="text-gray-300 hover:text-white transition-colors">
            العودة للرئيسية
          </Link>
        </div>
      </nav>
      
      <main className="max-w-4xl mx-auto px-6 py-20 text-right">
        <h1 className="text-4xl font-bold text-white mb-8">شروط الاستخدام</h1>
        <div className="prose prose-invert max-w-none text-gray-300">
          <p className="mb-4">مرحباً بك في منصة عدالتك. باستخدامك لهذه المنصة، فإنك توافق على الالتزام بشروط الاستخدام التالية.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. قبول الشروط</h2>
          <p className="mb-4">من خلال إنشاء حساب أو استخدام خدمات عدالتك، فإنك توافق على الالتزام بجميع القوانين واللوائح المعمول بها، وتقر بأنك مسؤول عن الامتثال لأي قوانين محلية معمول بها.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. حقوق وواجبات المستخدم</h2>
          <p className="mb-4">تتعهد بأن كافة المعلومات التي تقدمها صحيحة ودقيقة، وأنك تتحمل المسؤولية الكاملة عن أي نشاط يحدث تحت حسابك.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. مسؤولية المنصة</h2>
          <p className="mb-4">تقدم المنصة أدوات وخدمات لتسهيل التواصل وإدارة الشؤون القانونية، لكنها لا تقدم نصائح قانونية ملزمة ولا تمثل أي فرد أو جهة أمام المحاكم. الاستشارات عبر المساعد الذكي هي استرشادية وليست بديلاً عن المحامي.</p>
        </div>
      </main>
    </div>
  );
}
