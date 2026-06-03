import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Car, Compass, Calendar, CheckSquare, Info } from "lucide-react";

export default function ContactMap() {
  const [routeType, setRouteType] = useState<"car" | "walk" | "bus">("car");

  return (
    <div className="space-y-8">
      {/* Intro section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900">Контакты и Схема проезда</h2>
        <p className="text-sm text-slate-500 mt-1">
          Адрес автосервиса СТО «АвтоДок», телефоны, режим работы и интерактивная карта для прокрутки.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column info details */}
        <div className="lg:col-span-5 bg-[#1b2336] text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold pb-3 border-b border-slate-800 text-amber-500">
              СТО АвтоДок Москва
            </h3>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-amber-500 flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <span className="text-xxs font-mono uppercase text-gray-400 block tracking-wider">Адрес СТО:</span>
                <span className="text-sm font-semibold text-white">г. Москва, ул. Космонавтов, д. 18, стр. 2</span>
                <span className="text-[11px] text-gray-400 block mt-0.5">Рядом с м. ВДНХ (7 минут пешком), съезд в сторону Ярославского шоссе.</span>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-amber-500 flex-shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <span className="text-xxs font-mono uppercase text-gray-400 block tracking-wider">Режим работы:</span>
                <span className="text-sm font-semibold text-white">Без выходных: с 09:00 до 21:00</span>
                <span className="text-[11px] text-yellow-300 block mt-0.5">В праздничные дни работаем в стандартном режиме.</span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-amber-500 flex-shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <span className="text-xxs font-mono uppercase text-gray-400 block tracking-wider">Телефоны приемки:</span>
                <span className="text-sm font-semibold text-white block">+7 (495) 123-45-67</span>
                <span className="text-[11px] text-gray-400 font-mono block">+7 (903) 765-43-21 (WhatsApp / Viber)</span>
              </div>
            </div>

            {/* Contact mail */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-amber-500 flex-shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <span className="text-xxs font-mono uppercase text-gray-400 block tracking-wider">Email поддержка:</span>
                <span className="text-sm font-semibold text-white block">support-autodoc@autoserver.ru</span>
                <span className="text-[11px] text-gray-400 block">Для вопросов по договорам, запчастям и сотрудничеству.</span>
              </div>
            </div>
          </div>

          {/* Interactive Routing Helper */}
          <div className="bg-[#121824] p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="font-bold text-xs text-amber-400 uppercase font-mono tracking-wider flex items-center gap-1">
              <Compass size={12} />
              <span>Мини-Навигатор:</span>
            </h4>
            <div className="flex bg-[#1b2336] p-0.5 rounded-lg border border-slate-800 text-xxs gap-1">
              {[
                { type: "car", label: "На Авто" },
                { type: "walk", label: "Пешком" },
                { type: "bus", label: "Ещё варианты" }
              ].map((route) => (
                <button
                  key={route.type}
                  onClick={() => setRouteType(route.type as any)}
                  className={`flex-1 py-1 px-2 rounded-md font-medium text-center transition-all ${
                    routeType === route.type
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {route.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] text-gray-300 leading-relaxed font-sans min-h-[48px] animate-fade-in">
              {routeType === "car" && (
                <p>
                  🚗 <b>С ТТК / Проспекта Мира:</b> Двигайтесь по дублеру в сторону центра, сверните на ул. Космонавтов. Через 800 м сразу после перекрестка поверните во двор за шлагбаум АвтоДок. Код разблокировки шлагбаума выдается при записи.
                </p>
              )}
              {routeType === "walk" && (
                <p>
                  🚶 <b>От станции м. ВДНХ:</b> Выход №3 в сторону Проспекта Мира. Идите пешком прямо по ул. Космонавтов около 600 метров до дома 18, стр. 2 (здание за заправочной станцией). Вход под вывеску «СТО АвтоДок».
                </p>
              )}
              {routeType === "bus" && (
                <p>
                  🚌 <b>Общественным транспортом:</b> Трамваи № 11, 25 до остановки «Улица Космонавтов», автобусы № 311, 378, 451. Остановка находится в 50 метрах от ворот нашего сервисного центра.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right column maps container */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[400px] lg:h-auto min-h-[400px]">
          {/* Main map view using high quality Google / OpenStreetMap iframe embedded natively */}
          <div className="flex-1 w-full relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2241.6963493444907!2d37.6433391775798!3d55.81596798634885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b535fa3bd32ba7%3A0xe21568bad58a98b4!2z0YPQuy4g0JrQvtGB0LzQvtC90LDQstGC0L7QsiwgMTgsINCc0L7RgdC60LLQsCwgMTI5MzAx!5e0!3m2!1sru!2sru!4v1717424915301!5m2!1sru!2sru"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Интерактивная Яндекс и Гугл Карта АвтоДок"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Location indicators */}
          <div className="bg-slate-50 border-t border-slate-100 p-4 shrink-0 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Info size={14} className="text-amber-500 animate-bounce-slow" />
              <span>Широта: 55.815968, Долгота: 37.643339</span>
            </span>
            <div className="flex space-x-2">
              <span className="bg-amber-100 border border-amber-200 text-amber-700 text-[10px] uppercase font-mono tracking-wider font-extrabold px-2 py-0.5 rounded">
                Шлагбаум открыт
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
