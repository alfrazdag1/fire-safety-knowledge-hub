'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function FireFightingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const context = useLanguage();
  const lang = context?.lang ?? "en";
  const isAr = lang === "ar";

  const [openSection, setOpenSection] = useState<string | null>("water");

  const menu = [
    {
      key: "intro",
      title: isAr ? "المقدمة" : "Introduction",
      items: [
        {
          name: isAr ? "نظرة عامة" : "Overview",
          href: "/fireFighting/introduction",
        },
      ],
    },

    {
      key: "water",
      title: isAr ? "أنظمة الإطفاء المائية" : "Water-Based Systems",
      items: [
        {
          name: isAr ? "الرشاشات" : "Sprinklers",
          href: "/fireFighting/sprinklers",
        },
        {
          name: isAr ? "شبكات المواسير العمودية" : "Standpipe Systems",
          href: "/fireFighting/standpipe",
        },
        {
          name: isAr ? "بكرات الحريق" : "Hose Reels",
          href: "/fireFighting/hose-reels",
        },
        {
          name: isAr ? "مضخات الحريق" : "Fire Pumps",
          href: "/fireFighting/fire-pumps",
        },
        {
          name: isAr ? "خزانات المياه" : "Water Tanks",
          href: "/fireFighting/water-tanks",
        },
      ],
    },

    {
      key: "extinguishers",
      title: isAr ? "طفايات الحريق" : "Fire Extinguishers",
      items: [
        {
          name: isAr ? "جميع الأنواع" : "Overview",
          href: "/fireFighting/extinguishers",
        },
        {
          name: isAr ? "الماء" : "Water",
          href: "/fireFighting/extinguishers/water",
        },
        {
          name: isAr ? "الرغوة" : "Foam",
          href: "/fireFighting/extinguishers/foam",
        },
        {
          name: isAr ? "البودرة الجافة" : "Dry Powder",
          href: "/fireFighting/extinguishers/dry-powder",
        },
        {
          name: isAr ? "ثاني أكسيد الكربون" : "CO₂",
          href: "/fireFighting/extinguishers/co2",
        },
      ],
    },

    {
      key: "components",
      title: isAr ? "المكونات" : "Components",
      items: [
        {
          name: isAr ? "الصمامات" : "Valves",
          href: "/fireFighting/valves",
        },
        {
          name: isAr ? "وصلة الدفاع المدني" : "FDC",
          href: "/fireFighting/fire-department-connection",
        },
      ],
    },
  ];

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="w-72 border-r bg-white p-4 overflow-y-auto">

        <h2 className="text-xl font-bold mb-6">
          {isAr ? "أنظمة الإطفاء" : "Fire Fighting Systems"}
        </h2>

        <div className="space-y-4">

          {menu.map((section) => {
            const isOpen = openSection === section.key;

            return (
              <div key={section.key}>
                <button
                  onClick={() =>
                    setOpenSection(isOpen ? null : section.key)
                  }
                  className="w-full text-left flex justify-between items-center text-sm font-semibold text-gray-700 hover:text-blue-600"
                >
                  <span>{section.title}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="mt-2 space-y-1 pl-2">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;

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