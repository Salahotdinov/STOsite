import React, { useState } from "react";
import { Service } from "../types";
import { Search, Info, Check, Filter, BadgeX, Sparkles } from "lucide-react";

interface ServiceCatalogProps {
  services: Service[];
  onBookService: (serviceId: string) => void;
}

export default function ServiceCatalog({ services, onBookService }: ServiceCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [selectedServiceDetails, setSelectedServiceDetails] = useState<Service | null>(null);

  // Extract unique categories
  const categories = ["Все", ...Array.from(new Set(services.map((s) => s.category)))];

  // Filtering logic
  const filteredServices = services.filter((service) => {
    const matchesCategory = selectedCategory === "Все" || service.category === selectedCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Intro and Search Segment */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Каталог услуг и стоимости работ</h2>
          <p className="text-sm text-slate-500 mt-1">
            Выберите необходимую услугу. Все цены указаны за работу без учета стоимости запасных частей.
          </p>
        </div>
        
        {/* Search input bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Поиск по названию или описанию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm text-slate-800 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
          />
        </div>
      </div>

      {/* Category Selection Filter & Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Categories Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          <div className="font-mono text-xs uppercase text-slate-400 tracking-wider font-semibold pl-2 mb-3 flex items-center gap-1.5">
            <Filter size={12} />
            <span>Категории услуг</span>
          </div>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1 pb-3 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left whitespace-nowrap w-full ${
                  selectedCategory === cat
                    ? "bg-[#1b2336] text-white shadow-md font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden lg:block bg-gradient-to-br from-amber-500/5 to-yellow-500/5 p-4 rounded-xl border border-amber-500/10 mt-6">
            <h4 className="font-semibold text-slate-900 text-xs flex items-center gap-1">
              <Sparkles size={12} className="text-amber-500" />
              <span>Популярные позиции</span>
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Диагностика проводится на откалиброванном дилерском оборудовании. Запишитесь онлайн за 2 минуты!
            </p>
          </div>
        </div>

        {/* Dynamic Services grid and direct price lists */}
        <div className="lg:col-span-9 space-y-6">
          {filteredServices.length === 0 ? (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-500 max-w-lg mx-auto">
              <BadgeX size={40} className="mx-auto text-slate-400 mb-3" />
              <p className="font-bold text-slate-800">Работы не найдены</p>
              <p className="text-xs text-slate-500 mt-1">Попробуйте изменить категорию или поисковый запрос.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Все");
                }}
                className="mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-colors"
              >
                Сбросить поиск
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group"
                >
                  {service.popular && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] uppercase font-mono tracking-wider font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles size={10} /> Популярно
                    </span>
                  )}

                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase bg-slate-100 px-2 py-0.5 rounded font-medium">
                      {service.category}
                    </span>
                    <h3 className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors pr-16 text-base leading-snug">
                      {service.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {service.description || "Профессиональная работа по регламентам завода-изготовителя автомобиля."}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">Стоимость:</div>
                      <div className="text-lg font-extrabold text-[#121824] font-mono">
                        {service.price.toLocaleString("ru-RU")} <span className="text-sm font-sans font-medium text-slate-500">₽</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedServiceDetails(service)}
                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Подробнее об услуге"
                      >
                        <Info size={18} />
                      </button>
                      <button
                        onClick={() => onBookService(service.id)}
                        className="px-4 py-2 bg-[#121824] hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold rounded-lg transition-all"
                      >
                        Записаться
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Full Tabular Price-List Summary (Traditional format, easy to read) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mt-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Сводный прайс-лист СТО АвтоДок</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-mono text-xs uppercase">
                    <th className="py-3 px-4 pl-0">Услуга</th>
                    <th className="py-3 px-4">Категория</th>
                    <th className="py-3 px-4">Время выполнения</th>
                    <th className="py-3 px-4 text-right">Стоимость</th>
                    <th className="py-3 px-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredServices.map((service) => (
                    <tr key={"table-" + service.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4 pl-0 font-medium text-slate-800">{service.name}</td>
                      <td className="py-3 px-4">
                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                          {service.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 font-mono text-xs">{service.duration}</td>
                      <td className="py-3 px-4 text-right font-extrabold text-[#121824] font-mono whitespace-nowrap">
                        {service.price.toLocaleString("ru-RU")} ₽
                      </td>
                      <td className="py-3 px-4 text-right text-xs">
                        <button
                          onClick={() => onBookService(service.id)}
                          className="text-amber-600 font-bold hover:text-amber-500 transition-colors"
                        >
                          Запись
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Service details Dialog/Modal */}
      {selectedServiceDetails && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative animate-fade-in animate-scale-up">
            <button
              onClick={() => setSelectedServiceDetails(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-lg font-mono font-bold"
            >
              ✕
            </button>
            <span className="bg-amber-500/10 text-amber-700 text-[10px] uppercase font-mono tracking-wider font-extrabold px-3 py-1 rounded-full">
              {selectedServiceDetails.category}
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-3 pr-8 leading-snug">
              {selectedServiceDetails.name}
            </h3>
            
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              {selectedServiceDetails.description || "Детальное гарантийное ремонтное обслуживание во в соответствии с техническими стандартами марки автомобиля."}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <span className="text-[11px] text-slate-400 block uppercase font-mono">Примерное время:</span>
                <span className="font-bold text-slate-800 text-sm font-mono">{selectedServiceDetails.duration}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block uppercase font-mono">Базовая цена:</span>
                <span className="font-extrabold text-amber-600 text-base font-mono">{selectedServiceDetails.price.toLocaleString("ru-RU")} ₽</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedServiceDetails(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
              >
                Закрыть
              </button>
              <button
                onClick={() => {
                  const id = selectedServiceDetails.id;
                  setSelectedServiceDetails(null);
                  onBookService(id);
                }}
                className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                Выбрать и Записаться
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
