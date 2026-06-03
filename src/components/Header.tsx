import React from "react";
import { Wrench, MapPin, Phone, Clock, Settings } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, isAdmin, setIsAdmin }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#121824] text-white border-b border-gray-800 shadow-md">
      {/* Top bar with quick contacts */}
      <div className="hidden sm:block bg-[#0b0f19] text-xs text-gray-400 py-2 border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <MapPin size={13} className="text-amber-500" />
              <span>г. Москва, ул. Космонавтов, д. 18, стр. 2</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock size={13} className="text-amber-500" />
              <span>Ежедневно: 09:00 - 21:00</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Phone size={13} className="text-amber-500" />
              <span className="font-semibold text-gray-300 hover:text-white transition-colors">
                +7 (495) 123-45-67
              </span>
            </span>
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                if (!isAdmin) {
                  setActiveTab("admin");
                } else if (activeTab === "admin") {
                  setActiveTab("services");
                }
              }}
              className={`flex items-center space-x-1 px-2 py-0.5 rounded border ${
                isAdmin
                  ? "border-amber-500 bg-amber-500/10 text-amber-500"
                  : "border-gray-700 hover:border-gray-500 text-gray-400 hover:text-gray-200"
              } transition-all duration-200 text-xs font-mono`}
            >
              <Settings size={12} />
              <span>{isAdmin ? "Админ: On" : "Вход в Админку"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main header navbar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div
            onClick={() => setActiveTab("services")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:bg-amber-400 transition-colors">
              <Wrench size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                СТО <span className="text-amber-500 font-black">АвтоДок</span>
              </h1>
              <p className="text-[10px] text-gray-400 tracking-wider uppercase font-mono">
                профессиональный автосервис
              </p>
            </div>
          </div>

          {/* Mobile Admin toggle button */}
          <button
            onClick={() => {
              setIsAdmin(!isAdmin);
              if (!isAdmin) {
                setActiveTab("admin");
              } else if (activeTab === "admin") {
                setActiveTab("services");
              }
            }}
            className="sm:hidden p-2 rounded-lg bg-slate-800 text-gray-300 border border-slate-700"
            title="Админ-панель"
          >
            <Settings size={18} className={isAdmin ? "text-amber-500 animate-spin-slow" : ""} />
          </button>
        </div>

        {/* Navigation Menu Links */}
        <nav className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {[
            { id: "services", label: "Услуги и Цены" },
            { id: "booking", label: "Онлайн-Запись" },
            { id: "portfolio", label: "Наши Работы" },
            { id: "reviews", label: "Отзывы" },
            { id: "contacts", label: "Контакты" },
            ...(isAdmin ? [{ id: "admin", label: "Админ-Панель" }] : []),
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-amber-500 text-slate-950 shadow-md font-semibold"
                  : "text-gray-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:block">
          <button
            onClick={() => setActiveTab("booking")}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-sm font-bold rounded-lg shadow-[0_4px_12px_rgba(245,158,11,0.2)] hover:shadow-[0_4px_18px_rgba(245,158,11,0.3)] transition-all transform hover:-translate-y-0.5"
          >
            Записаться на СТО
          </button>
        </div>
      </div>
    </header>
  );
}
