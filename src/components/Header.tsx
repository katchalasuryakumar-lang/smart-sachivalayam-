import React, { useState, useEffect } from "react";
import { Building2, Clock, Phone, Sun, Moon, Globe, ChevronDown } from "lucide-react";
import { TRANSLATIONS } from "../translations";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: "en" | "te";
  setLanguage: (lang: "en" | "te") => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  language, 
  setLanguage, 
  theme, 
  setTheme
}: HeaderProps) {
  const [time, setTime] = useState<string>("");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString(language === "te" ? "te-IN" : "en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  const t = TRANSLATIONS[language];

  const navItems = [
    { id: "home", label: t.dashboardTab },
    { id: "services", label: t.servicesTab },
    { id: "schemes", label: t.schemesTab },
    { id: "certificates", label: t.certsTab },
    { id: "my-applications", label: t.myApplicationsTab },
    { id: "grievances", label: t.grievancesTab },
    { id: "ai-assistant", label: t.aiTab },
    { id: "contact", label: t.contactsTab }
  ];

  return (
    <header className="md:sticky md:top-0 relative z-40 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors duration-200" id="app-header">
      {/* Top Banner (Government Notice / Contact) */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-900 dark:from-slate-900 dark:to-blue-950 text-white text-[11px] sm:text-xs px-4 py-2 hidden sm:flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-0 font-medium select-none animate-fade-in">
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="inline-flex py-0.5 px-2.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider animate-pulse font-sans">
            {t.officialPortal}
          </span>
          <span className="text-slate-100 dark:text-slate-200 font-sans">{t.govAp}</span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center font-sans">
          <div className="flex items-center gap-1.5">
            <Phone className="w-3 h-3 text-amber-400" />
            <span>{t.tollFree}</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-95">
            <Clock className="w-3 h-3 text-amber-300" />
            <span>
              {t.portalTime} <span className="font-mono bg-slate-800/50 px-1.5 py-0.5 rounded font-black text-amber-400">{time || "Loading..."}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Primary Brand Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 animate-fade-in">
        {/* State Emblem & Text Branding */}
        <div 
          className="flex items-center gap-3.5 cursor-pointer select-none" 
          onClick={() => {
            setActiveTab("home");
          }}
        >
          <div className="relative p-2.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-amber-400 rounded-xl border border-blue-100 dark:border-slate-700 flex items-center justify-center shadow-xs">
            {/* Custom high-polish AP emblem representation */}
            <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="4" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1.5" />
              <path d="M50 20V80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M20 50H80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="50" r="14" fill="currentColor" opacity="0.15" />
              <circle cx="50" cy="50" r="6" fill="currentColor" />
              <path d="M35 35L65 65" stroke="currentColor" strokeWidth="2" />
              <path d="M65 35L35 65" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="absolute -bottom-1 -right-1 bg-amber-500 rounded-full p-0.5 border border-white dark:border-slate-800">
              <Building2 className="w-2.5 h-2.5 text-slate-950" />
            </div>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none uppercase font-sans">
              {t.appName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium font-sans mt-1">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Action Button, Language Toggle & Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center md:justify-end">
          
          {/* Theme Toggler Button */}
          <button
            onClick={() => {
              const nextTheme = theme === "light" ? "dark" : "light";
              setTheme(nextTheme);
            }}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition duration-150 cursor-pointer flex items-center justify-center relative shadow-3xs"
            title={theme === "light" ? t.darkModeLabel : t.lightModeLabel}
            id="theme-toggle-btn"
          >
            {theme === "light" ? (
              <Moon className="w-4.5 h-4.5 transition-transform hover:rotate-12 duration-200" />
            ) : (
              <Sun className="w-4.5 h-4.5 transition-transform hover:scale-110 duration-205 text-amber-400" />
            )}
          </button>

          {/* Languages Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              onBlur={() => setTimeout(() => setLangDropdownOpen(false), 200)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-xs transition duration-155 flex items-center gap-2 cursor-pointer shadow-3xs select-none"
              id="language-dropdown-trigger"
            >
              <Globe className="w-4 h-4 text-slate-400 dark:text-slate-300" />
              <span>{language === "te" ? "తెలుగు" : "English"}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-32 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 overflow-hidden font-sans">
                <button
                  onMouseDown={() => setLanguage("en")}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold cursor-pointer transition ${
                    language === "en"
                      ? "bg-blue-50 dark:bg-slate-700/50 text-blue-700 dark:text-amber-400 font-bold"
                      : "hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  English
                </button>
                <button
                  onMouseDown={() => setLanguage("te")}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold cursor-pointer transition ${
                    language === "te"
                      ? "bg-blue-50 dark:bg-slate-700/50 text-blue-700 dark:text-amber-400 font-bold"
                      : "hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            )}
          </div>

          {/* Instant AI Support banner badge */}
          <button
            onClick={() => setActiveTab("ai-assistant")}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-amber-500 hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-450 text-slate-950 rounded-xl transition duration-155 hover:scale-102 shadow-sm font-sans cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950"></span>
            </span>
            {t.instantAiSupport}
          </button>

        </div>
      </div>

      {/* Navigation Links Scroll Container */}
      <div className="bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex overflow-x-auto no-scrollbar py-1 space-x-1" aria-label="Global">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`py-3.5 px-4 text-xs font-bold border-b-2 whitespace-nowrap transition-all duration-150 font-sans cursor-pointer ${
                  activeTab === item.id
                    ? "border-blue-700 dark:border-amber-400 text-blue-700 dark:text-amber-400 font-black bg-blue-50/40 dark:bg-slate-800/40"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100/40 dark:hover:bg-slate-800/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
