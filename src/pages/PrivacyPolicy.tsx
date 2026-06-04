import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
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
        <h1 className="text-4xl font-bold text-white mb-8">سياسة الخصوصية</h1>
        <div className="prose prose-invert max-w-none text-gray-300">
          <p className="mb-4">تعتبر الخصوصية من أهم أولوياتنا في منصة عدالتك. توضح هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك الشخصية.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. المعلومات التي نجمعها</h2>
          <p className="mb-4">نقوم بجمع المعلومات التي تقدمها لنا مباشرة عند التسجيل في المنصة، مثل الاسم، رقم الهاتف، البريد الإلكتروني، والمعلومات المتعلقة بالقضايا أو الاستشارات.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. استخدام المعلومات</h2>
          <p className="mb-4">نستخدم المعلومات لتوفير الخدمات القانونية وتحسين تجربتك عبر المنصة. كما نستخدمها للتواصل معك بشأن قضاياك وتحديثات الحساب.</p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. حماية البيانات</h2>
          <p className="mb-4">نحن نطبق إجراءات أمنية صارمة لحماية بياناتك من الوصول غير المصرح به، والتعديل، والكشف، والإتلاف. يتم تشفير جميع البيانات الحساسة.</p>
        </div>
      </main>
    </div>
  );
}
