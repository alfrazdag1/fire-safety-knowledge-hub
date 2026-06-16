'use client';

import { use } from "react";
import { useLanguage } from "../../context/LanguageContext";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link"; 
import { articles } from "../../data/articles";

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const languageContext = useLanguage();
  const lang = languageContext?.lang || 'en';

  const { slug } = use(params);

  const article = articles[slug];

  if (!article) {
    return <h1 className="p-6">Article not found</h1>;
  }

  return (
    <main dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex">
      <div className="flex flex-col">
       {Object.values(articles).map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`}>
            <div className="mb-2 p-2 text-blue-800 font-bold hover:bg-gray-200 rounded border cursor-pointer">
              {lang === "en" ? a.titleEn : a.titleAr}
            </div>
          </Link>
        ))}
      </div>

      {/* Content */}
      <div className="w-2/3 px-6">
        <h1 className="text-3xl font-bold mb-4">
          {lang === "en" ? article.titleEn : article.titleAr}
        </h1>

        <div className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {lang === "en" ? article.contentEn : article.contentAr || article.contentEn}
          </ReactMarkdown>
        </div>
      </div>

 

</main>
  );
}