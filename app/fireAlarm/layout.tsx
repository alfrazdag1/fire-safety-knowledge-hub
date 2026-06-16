'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function FireAlarmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const context = useLanguage();
  const lang = context?.lang ?? "en";
  const isAr = lang === "ar";

  const [openSection, setOpenSection] = useState<string | null>("Detectors");

  const menu = [
    {
      key: "intro",
      title: isAr ? "المقدمة" : "Introduction",
      items: [
        { name: isAr ? "نظرة عامة" : "Overview", href: "/fireAlarm/introduction" },
      ],
    },
    {
      key: "panels",
      title: isAr ? "لوحات التحكم" : "Control Panels",
      items: [
        { name: "FACP", href: "/fireAlarm/control-panels/facp" },
        { name: isAr ? 'تقليدي' : 'Conventional', href: "/fireAlarm/control-panels/conventional" },
        { name: isAr ? 'معنون' : 'Addressable', href: "/fireAlarm/control-panels/addressable" },
      ],
    },
    {
      key: "detectors",
      title: isAr ? "أجهزة الكشف" : "Detectors",
      items: [
        {
          name: isAr ? "كاشف الدخان" : "Smoke Detectors",
          href: "/fireAlarm/detectors/smoke",
        },
        {
          name: isAr ? "كاشف الحرارة" : "Heat Detectors",
          href: "/fireAlarm/detectors/heat",
        },
        {
          name: isAr ? "كاشف اللهب" : "Flame Detectors",
          href: "/fireAlarm/detectors/flame",
        },
        { name: isAr ? "كاشف خطي" : "Gas Detectors", href: "/fireAlarm/detectors/beam" },
      ],
    },
  {
      key: 'dvices',
      title: isAr ? "الأجهزة" : "Devices",
      items: [
        { name: isAr ? 'نقطة نداء يدوية' : 'Manual Call Points', href: "/fireAlarm/devices/mcp" },
        { name: isAr ? 'modules ' : ' modules ', href: "/fireAlarm/devices/modules" },
        { name: isAr ? ' اجهزة التنبيه ' : 'Sounders', href: "/fireAlarm/devices/sounders" },
        { name: isAr ? 'أجهزة التنبيه الضوئية' : 'Strobes', href: "/fireAlarm/devices/strobes" },
      ]
    }
  ];

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="w-72 border-r bg-white p-4 overflow-y-auto">

        <h2 className="text-xl font-bold mb-6">
          {isAr ? "نظام إنذار الحريق" : "Fire Alarm System"}
        </h2>

        <div className="space-y-4">

          {menu.map((section) => {
            const isOpen = openSection === section.key;

            return (
              <div key={section.key}>

                {/* Section Header */}
                <button
                  onClick={() =>
                    setOpenSection(isOpen ? null : section.key)
                  }
                  className="w-full text-left flex justify-between items-center text-sm font-semibold text-gray-700 hover:text-blue-600"
                >
                  <span>{section.title}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>

                {/* Items */}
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
                                ? "bg-blue-600 text-white"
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