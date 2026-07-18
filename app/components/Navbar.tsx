'use client';

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const context = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  if (!context) return null;

  const { lang, setLang } = context;

  const links = [
    {
      href: "/",
      en: "Home",
      ar: "الرئيسية",
    },
    {
      href: "/fireAlarm",
      en: "Fire Alarm",
      ar: "إنذار الحريق",
    },
    {
      href: "/fireFighting",
      en: "Fire Fighting",
      ar: "مكافحة الحريق",
    },
    {
      href: "/safetyTips",
      en: "Safety Tips",
      ar: "نصائح السلامة",
    },
    {
      href: "/quiz",
      en: "Quiz",
      ar: "الاختبار",
    },
    {
      href: "/articles",
      en: "Articles",
      ar: "المقالات",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        dir={lang === "ar" ? "rtl" : "ltr"}
        style={{
        height: isMobile ? "85px" : "100px",
        backgroundColor: "#e0f2fe",
    }}
        className="sticky top-0 z-50 border-b border-gray-200 bg-blue-100 shadow-md"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">

          {/* Logo */}
          <Link
            href="/"
            className="text-lg font-bold text-gray-800 sm:text-xl md:text-2xl"
          >
            {lang === "en"
              ? "Fire Safety 🔥"
              : "السلامة من الحريق 🔥"}
          </Link>

          {/* Desktop Links */}
          {!isMobile && (
            <div className="flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
                >
                  {lang === "en" ? link.en : link.ar}
                </Link>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">

            {/* Language Button */}
            <button
              onClick={() =>
                setLang(lang === "en" ? "ar" : "en")
              }
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>

            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={() => setMenuOpen(true)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-xl hover:bg-gray-100"
                aria-label="Open menu"
              >
                ☰
              </button>
            )}

          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && isMobile && (
        <div
          className="fixed inset-0 z-[100] bg-black/40"
          onClick={() => setMenuOpen(false)}
        >
          <div
            dir={lang === "ar" ? "rtl" : "ltr"}
            className={`absolute top-0 h-full w-80 max-w-[85%] bg-white p-5 shadow-2xl ${
              lang === "ar" ? "right-0" : "left-0"
            }`}
            onClick={(event) => event.stopPropagation()}
          >

            {/* Menu Header */}
            <div className="mb-6 flex items-center justify-between border-b pb-4">

              <h2 className="text-xl font-bold">
                {lang === "en" ? "Menu" : "القائمة"}
              </h2>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-3xl text-gray-600 hover:text-gray-900"
                aria-label="Close menu"
              >
                &times;
              </button>

            </div>

            {/* Mobile Links */}
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
                >
                  {lang === "en" ? link.en : link.ar}
                </Link>
              ))}
            </div>

          </div>
        </div>
      )}
    </>
  );
}