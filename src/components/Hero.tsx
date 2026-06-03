import React from "react";
import { ShieldCheck, Sparkles, Award, UserCheck, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onBookClick, onExploreServices }: HeroProps) {
  const guarantees = [
    {
      icon: <ShieldCheck className="text-amber-500 w-5 h-5 flex-shrink-0" />,
      title: "Гарантия на работы 1 год",
      desc: "Предоставляем официальную письменную гарантию на все выполненные ремонтные работы и запчасти."
    },
    {
      icon: <Award className="text-amber-500 w-5 h-5 flex-shrink-0" />,
      title: "Честное ценообразование",
      desc: "Никаких скрытых платежей, несогласованного ремонта или выдуманных неисправностей. Все строго по смете."
    },
    {
      icon: <UserCheck className="text-amber-500 w-5 h-5 flex-shrink-0" />,
      title: "Опытные мастера-механики",
      desc: "Все наши мастера имеют стаж более 7 лет и регулярно проходят программы сертификации автоконцернов."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#121824] text-white py-12 md:py-20 border-b border-gray-800">
      {/* Absolute background accent elements for high-end feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 left-10 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main textual hook block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-500 px-3 py-1 rounded-full text-xs font-mono">
              <Sparkles size={14} className="animate-pulse" />
              <span>Современное оборудование 3D-диагностики</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Профессиональный автосервис <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-300">
                АвтоДок — С заботой о Вашем авто
              </span>
            </h1>

            <p className="text-gray-300 text-base md:text-lg max-w-xl">
              Выполняем полный комплекс ремонтных работ и регламентного технического обслуживания легковых автомобилей и внедорожников любых марок. Диагностика ходовой — всего за 800 рублей!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={onBookClick}
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-base rounded-lg shadow-[0_4px_20px_rgba(245,158,11,0.3)] hover:shadow-[0_4px_25px_rgba(245,158,11,0.4)] transition-all transform hover:-translate-y-0.5"
              >
                Онлайн-запись на сервис
              </button>
              <button
                onClick={onExploreServices}
                className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-medium text-base rounded-lg border border-slate-700 transition-all hover:border-slate-500"
              >
                Посмотреть услуги и цены
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 text-center border-t border-slate-800">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 font-mono">20+</div>
                <div className="text-xxs sm:text-xs text-gray-400 mt-1 uppercase tracking-wider">Лет на рынке</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">3500+</div>
                <div className="text-xxs sm:text-xs text-gray-400 mt-1 uppercase tracking-wider">Обслуженных авто</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">100%</div>
                <div className="text-xxs sm:text-xs text-gray-400 mt-1 uppercase tracking-wider">Гарантия качества</div>
              </div>
            </div>
          </div>

          {/* Guarantees side panel design */}
          <div className="lg:col-span-5 bg-[#1b2336] rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl relative">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center font-bold text-lg font-mono">
              ★
            </div>
            
            <h3 className="text-xl font-bold mb-6 text-white pb-3 border-b border-slate-800">
              Почему автовладельцы выбирают АвтоДок:
            </h3>

            <div className="space-y-6">
              {guarantees.map((item, id) => (
                <div key={id} className="flex items-start space-x-4">
                  <div className="p-2 bg-slate-800 rounded-lg border border-slate-700">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-base">{item.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-gray-400">
              <span className="flex items-center space-x-1">
                <CheckCircle2 size={13} className="text-green-500" />
                <span>Сертифицированные масла</span>
              </span>
              <span className="flex items-center space-x-1">
                <CheckCircle2 size={13} className="text-green-500" />
                <span>Оригинальные запчасти</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
