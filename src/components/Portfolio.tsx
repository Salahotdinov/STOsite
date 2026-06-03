import React, { useState, useRef } from "react";
import { PortfolioItem } from "../types";
import { Sparkles, Calendar, BadgeCheck, ShieldAlert, ArrowLeftRight } from "lucide-react";

interface PortfolioProps {
  items: PortfolioItem[];
}

export default function Portfolio({ items }: PortfolioProps) {
  return (
    <div className="space-y-8">
      {/* Intro section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900">Портфолио выполненных работ</h2>
        <p className="text-sm text-slate-500 mt-1">
          Посмотрите реальные примеры состояния автомобилей клиентов «До» и результатов восстановительного ремонта «После» в АвтоДок.
        </p>
      </div>

      {/* Grid of comparison cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {items.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

// Draggable before/after slider component inside the cards
function PortfolioCard({ item }: { item: PortfolioItem; key?: React.Key }) {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all flex flex-col justify-between">
      {/* Visual comparison area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden select-none cursor-ew-resize bg-slate-900"
      >
        {/* "Before" image occupies full size underneath */}
        <img
          src={item.imageBefore}
          alt="До"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute bottom-3 left-3 bg-red-600/90 text-white text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-1 rounded">
          До ремонта
        </div>

        {/* "After" image sits over, showing only portion according to slider position */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={item.imageAfter}
            alt="После"
            className="absolute inset-y-0 left-0 h-full w-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
          />
          <div className="absolute bottom-3 left-3 bg-green-600/90 text-white text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-1 rounded whitespace-nowrap">
            После ремонта
          </div>
        </div>

        {/* Vertical line slider handle */}
        <div
          className="absolute inset-y-0 w-1 bg-white shadow-2xl z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center text-slate-950 shadow-xl cursor-ew-resize">
            <ArrowLeftRight size={14} className="stroke-[2.5]" />
          </div>
        </div>

        {/* Hint toggle overlay */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-[10px] py-1 px-2.5 rounded text-gray-300 font-medium">
          ← Перетаскивайте ползунок →
        </div>
      </div>

      {/* Metadata, Info text and outcomes */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-500 font-mono tracking-wider uppercase px-2.5 py-0.5 rounded font-bold">
            {item.category}
          </span>
          <div className="flex space-x-4 text-xs font-mono text-slate-400">
            {item.duration && (
              <span>⏱ {item.duration}</span>
            )}
            {item.serviceCost && (
              <span className="text-slate-700 font-semibold font-sans">₽ {item.serviceCost.toLocaleString("ru-RU")}</span>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-extrabold text-[#121824] leading-snug text-lg">
            {item.title}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            {item.description}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1.5 text-green-600">
            <BadgeCheck size={14} /> Результат гарантирован
          </span>
          <span className="font-mono text-[10px] text-slate-300">
            id: {item.id}
          </span>
        </div>
      </div>
    </div>
  );
}
