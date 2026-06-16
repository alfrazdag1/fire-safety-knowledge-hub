'use client';
import Link from 'next/link'
import { useLanguage } from '../context/LanguageContext'

const Page = () => {
  const { lang } = useLanguage() || { lang: 'en' };


  return (
    <main className="flex flex-col items-center justify-center mt-10 p-4">
      <h1 className="text-4xl font-bold mb-6">{lang === "en" ? "Quiz!" : "اختبار!"}</h1>
      <p className="text-lg text-gray-600 mb-4">
        {lang === "en"
          ? "Click the button below to start the quiz."
          : "انقر على الزر أدناه لبدء الاختبار."}
      </p>
      <Link href="/quiz/fireAlarm" className="w-1/3 p-6 my-4 flex items-center bg-blue-200 mx-auto bg-white border rounded shadow hover-lg hover:scale-105 transition">
       {lang === "en" ? "Fire Alarm Survival Quiz" : " اختبار التحدي في انذار الحريق"}
      </Link>
      <Link href="/quiz/fireFighting" className="w-1/3 p-6 my-4 flex items-center bg-blue-200 mx-auto bg-white border rounded shadow hover-lg hover:scale-105 transition">
        {lang === "en" ? "Fire Fighting Quiz" : "اختبار مكافحة الحريق"}
      </Link>
    </main>
  )
}

export default Page