'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function SafetyTipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const context = useLanguage();
  const lang = context?.lang ?? "en";
  const isAr = lang === "ar";

  const [openSection, setOpenSection] =
    useState<string | null>("general");

  const menu = [
    {
      key: "general",
      title: isAr ? "معلومات عامة" : "General",
      items: [
        {
          name: isAr ? "مقدمة" : "Introduction",
          href: "/safetyTips/introduction",
        },
      ],
    },

    {
      key: "prevention",
      title: isAr ? "الوقاية من الحريق" : "Fire Prevention",
      items: [
        {
          name: isAr ? "الوقاية من الحريق" : "Fire Prevention",
          href: "/safetyTips/fire-prevention",
        },
        {
          name: isAr ? "كواشف الدخان" : "Smoke Detectors",
          href: "/safetyTips/smoke-detectors",
        },
      ],
    },

    {
      key: "evacuation",
      title: isAr ? "الطوارئ والإخلاء" : "Emergency & Evacuation",
      items: [
        {
          name: isAr ? "الإخلاء في الطوارئ" : "Emergency Evacuation",
          href: "/safetyTips/emergency-evacuation",
        },
      ],
    },

    {
      key: "usage",
      title: isAr ? "استخدام معدات السلامة" : "Safety Equipment",
      items: [
        {
          name: isAr
            ? "استخدام طفايات الحريق"
            : "Using Fire Extinguishers",
          href: "/safetyTips/extinguisher-use",
        },
      ],
    },

    {
      key: "locations",
      title: isAr ? "السلامة في المواقع المختلفة" : "Safety by Location",
      items: [
        {
          name: isAr ? "السلامة المنزلية" : "Home Safety",
          href: "/safetyTips/home-safety",
        },
        {
          name: isAr ? "السلامة في المكاتب" : "Office Safety",
          href: "/safetyTips/office-safety",
        },
        {
          name: isAr ? "السلامة الكهربائية" : "Electrical Safety",
          href: "/safetyTips/electrical-safety",
        },
        {
          name: isAr ? "سلامة الأطفال" : "Children Safety",
          href: "/safetyTips/children-safety",
        },
      ],
    },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="flex min-h-screen bg-gray-50"
    >
      {/* Sidebar */}
      <aside className="w-72 border-r bg-white p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-6">
          {isAr ? "نصائح السلامة" : "Safety Tips"}
        </h2>

        <div className="space-y-4">
          {menu.map((section) => {
            const isOpen = openSection === section.key;

            return (
              <div key={section.key}>
                <button
                  onClick={() =>
                    setOpenSection(
                      isOpen ? null : section.key
                    )
                  }
                  className="w-full text-left flex justify-between items-center text-sm font-semibold text-gray-700 hover:text-red-600"
                >
                  <span>{section.title}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="mt-2 space-y-1 pl-2">
                    {section.items.map((item) => {
                      const isActive =
                        pathname === item.href;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`
                            block px-3 py-2 rounded text-sm transition
                            ${
                              isActive
                                ? "bg-red-600 text-white"
                                : "text-gray-700 hover:bg-gray-100"
                            }
                          `}
                        >
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}