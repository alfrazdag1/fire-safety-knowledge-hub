'use client';

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const context = useLanguage();
  
  if (!context) return null;
  
  const { lang, setLang } = context;

  return (
    <nav dir={lang === 'ar' ? 'rtl' : 'ltr'} 
    className="flex justify-between items-center p-6 bg-blue-200 shadow-md sticky top-0">
      <div className="flex items-center space-x-4">
       {/* Logo */}
      <h1 className="text-3xl font-bold">
        {lang === 'en' ? 'Fire Safety 🔥' : 'السلامة من الحريق 🔥'}
      </h1>

      {/* Links */}
      <div className="space-x-4">
        <Link href="/" className="hover:text-blue-500 mx-2 border p-3 rounded-lg" >
          {lang === 'en' ? 'Home' : 'الرئيسية'}
        </Link>

        <Link href="/fireAlarm" className="hover:text-blue-500 mx-2 border p-3 rounded-lg">
          {lang === 'en' ? 'Fire Alarm' : 'انذار الحريق'}
        </Link>

        <Link href="/fireFighting" className="hover:text-blue-500 mx-2 border p-3 rounded-lg" >
          {lang === 'en' ? 'Fire Fighting' : 'مكافحة الحريق'}
        </Link>

        <Link href="/safetyTips" className="hover:text-blue-500 mx-2 border p-3 rounded-lg">
          {lang === 'en' ? 'Safety Tips' : 'نصائح السلامة'}
        </Link>

        <Link href="/quiz" className="hover:text-blue-500 mx-2 border p-3 rounded-lg">
          {lang === 'en' ? 'Quiz' : 'الاختبار'}
        </Link>
        
        <Link href="/articles" className="hover:text-blue-500 mx-2 border p-3 rounded-lg">
          {lang === 'en' ? 'Articles' : 'المقالات'}
        </Link>
      </div>

      </div>
       {/* Language Switch */}
      <div className="space-x-2">
        {lang == 'en' ? <button
          onClick={() => setLang('ar')}
          className="px-2 py-1 border rounded"
        >
          العربية
        </button> :  <button
          onClick={() => setLang('en')}
          className="px-2 py-1 border rounded"
        >
          English
        </button> }
        
       
      </div>
      
      

    </nav>
  );
}