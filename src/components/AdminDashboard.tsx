import React, { useState } from "react";
import { Service, Booking, Review, SystemConfig, EmailLog } from "../types";
import {
  Wrench,
  Calendar,
  Check,
  X,
  Plus,
  Trash2,
  Sliders,
  MailCheck,
  AlertTriangle,
  UserCheck2,
  Save,
  Clock,
  Star,
  RefreshCw,
  Edit2
} from "lucide-react";

interface AdminDashboardProps {
  services: Service[];
  bookings: Booking[];
  reviews: Review[];
  config: SystemConfig;
  emailLogs: EmailLog[];
  onRefreshData: () => void;
  onUpdateBooking: (id: string, updates: Partial<Booking>) => Promise<boolean>;
  onDeleteBooking: (id: string) => Promise<boolean>;
  onUpdateReviewApproval: (id: string, approved: boolean) => Promise<boolean>;
  onDeleteReview: (id: string) => Promise<boolean>;
  onUpdateConfig: (newConfig: SystemConfig) => Promise<boolean>;
  onAddService: (service: Omit<Service, "id">) => Promise<boolean>;
  onUpdateService: (id: string, service: Partial<Service>) => Promise<boolean>;
  onDeleteService: (id: string) => Promise<boolean>;
  onClearEmailLogs: () => Promise<boolean>;
}

export default function AdminDashboard({
  services,
  bookings,
  reviews,
  config,
  emailLogs,
  onRefreshData,
  onUpdateBooking,
  onDeleteBooking,
  onUpdateReviewApproval,
  onDeleteReview,
  onUpdateConfig,
  onAddService,
  onUpdateService,
  onDeleteService,
  onClearEmailLogs
}: AdminDashboardProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<"bookings" | "services" | "reviews" | "config">("bookings");

  // Local state for adding/editing services
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [showAddServiceForm, setShowAddServiceForm] = useState(false);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    category: "ТО и фильтры",
    price: 1000,
    duration: "1 ч",
    description: "",
    popular: false
  });

  // Local state for configuration
  const [configForm, setConfigForm] = useState<SystemConfig>({ ...config });

  React.useEffect(() => {
    setConfigForm({ ...config });
  }, [config]);

  // Handle service CRUD
  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.name.trim()) return;

    if (editingServiceId) {
      const success = await onUpdateService(editingServiceId, serviceForm);
      if (success) {
        setEditingServiceId(null);
        resetServiceForm();
      }
    } else {
      const success = await onAddService(serviceForm);
      if (success) {
        setShowAddServiceForm(false);
        resetServiceForm();
      }
    }
  };

  const resetServiceForm = () => {
    setServiceForm({
      name: "",
      category: "ТО и фильтры",
      price: 1000,
      duration: "1 ч",
      description: "",
      popular: false
    });
  };

  const handleEditServiceClick = (service: Service) => {
    setEditingServiceId(service.id);
    setServiceForm({
      name: service.name,
      category: service.category,
      price: service.price,
      duration: service.duration,
      description: service.description || "",
      popular: !!service.popular
    });
    setActiveAdminTab("services");
  };

  // Handle config submit
  const handleConfigSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateConfig(configForm);
  };

  return (
    <div className="space-y-6">
      {/* Header info panel */}
      <div className="bg-[#121824] text-white rounded-2xl p-6 border border-slate-800 shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sliders size={20} className="text-amber-500 animate-spin-slow" />
            <span>Панель администратора СТО</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Управление заявками на ремонт, каталогом услуг, модерацией отзывов, отправкой уведомлений и симулятором E-mail оповещений.
          </p>
        </div>
        <button
          onClick={onRefreshData}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-500 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
        >
          <RefreshCw size={12} />
          <span>Обновить базу</span>
        </button>
      </div>

      {/* Admin internal navigation bar */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: "bookings", label: "Заявки", count: bookings.length },
          { id: "services", label: "Услуги", count: services.length },
          { id: "reviews", label: "Отзывы", count: reviews.filter(r => !r.approved).length, isWarning: true },
          { id: "config", label: "Настройки уведомлений" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveAdminTab(tab.id as any)}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-all flex items-center gap-2 ${
              activeAdminTab === tab.id
                ? "border-amber-500 text-amber-600 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && tab.count > 0 && (
              <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono ${
                tab.isWarning && tab.count > 0
                  ? "bg-amber-500 text-slate-950 font-bold"
                  : "bg-slate-100 text-slate-600"
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Dynamic Tab Switch outputs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        {activeAdminTab === "bookings" && (
          <div className="space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-50 pb-3 flex items-center gap-2">
              <Calendar size={18} className="text-amber-500" />
              <span>Заявки клиентов на автосервис ({bookings.length})</span>
            </h3>

            {bookings.length === 0 ? (
              <div className="py-12 bg-slate-50 rounded-xl text-center text-slate-400 text-xs font-sans">
                Нет активных или архивных записей на сервис.
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map(b => (
                  <div key={b.id} className="border border-slate-100 rounded-xl p-5 hover:border-slate-300 transition-all space-y-4 bg-slate-50/20">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left: Client and booking date */}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{b.name}</span>
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-medium">
                            {b.carModel}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1 space-y-0.5">
                          <p>📞 Телефон: <a href={`tel:${b.phone}`} className="text-blue-600 font-semibold">{b.phone}</a></p>
                          {b.email && <p>✉ Email: {b.email}</p>}
                        </div>
                      </div>

                      {/* Middle: Service name and target date */}
                      <div className="text-xs">
                        <p className="font-semibold text-slate-800">
                          🛠 Услуга ID: {b.serviceId} (
                          {services.find(s => s.id === b.serviceId)?.name || "Выбранная услуга"}
                          )
                        </p>
                        <p className="text-slate-500 mt-1 flex items-center gap-1">
                          <Clock size={12} className="text-amber-500" />
                          <span>Назначено: <b>{b.date}</b> в <b>{b.timeSlot}</b></span>
                        </p>
                      </div>

                      {/* Right: Actions and Status Dropdown */}
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={b.status}
                          onChange={(e) => onUpdateBooking(b.id, { status: e.target.value as any })}
                          className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg border focus:outline-none ${
                            b.status === "confirmed" ? "bg-emerald-50 text-emerald-700 border-emerald-250" :
                            b.status === "in_progress" ? "bg-amber-50 text-amber-700 border-amber-250" :
                            b.status === "completed" ? "bg-blue-50 text-blue-700 border-blue-250" :
                            b.status === "cancelled" ? "bg-slate-100 text-slate-500 border-slate-300" :
                            "bg-orange-50 text-orange-700 border-orange-250 animate-pulse"
                          }`}
                        >
                          <option value="pending">⏳ Ожидает (Очередь)</option>
                          <option value="confirmed">✅ Подтверждена</option>
                          <option value="in_progress">🔧 В работе</option>
                          <option value="completed">🎉 Готов к выдаче</option>
                          <option value="cancelled">❌ Отменена</option>
                        </select>

                        <button
                          onClick={() => {
                            if (confirm("Вы действительно хотите полностью удалить эту заявку?")) {
                              onDeleteBooking(b.id);
                            }
                          }}
                          className="p-1.5 border border-rose-200 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Удалить заявку"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Admin comments container */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-3">
                      <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 font-bold shrink-0">
                        Заметка СТО:
                      </span>
                      <input
                        type="text"
                        placeholder="Добавить примечание по запчастям или деталям..."
                        defaultValue={b.adminComment || ""}
                        onBlur={(e) => onUpdateBooking(b.id, { adminComment: e.target.value })}
                        className="flex-1 bg-transparent border-none py-0.5 px-1 outline-none text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeAdminTab === "services" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-slate-50 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Wrench size={18} className="text-amber-500" />
                <span>Каталог и Редактор услуг СТО ({services.length})</span>
              </h3>
              <button
                onClick={() => {
                  setEditingServiceId(null);
                  resetServiceForm();
                  setShowAddServiceForm(!showAddServiceForm);
                }}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-all flex items-center gap-1"
              >
                <Plus size={14} />
                <span>{showAddServiceForm ? "Скрыть форму" : "Новая услуга"}</span>
              </button>
            </div>

            {/* Service Form container */}
            {(showAddServiceForm || editingServiceId) && (
              <form onSubmit={handleServiceSubmit} className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-4 animate-fade-in">
                <h4 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider text-amber-600">
                  {editingServiceId ? `Редактирование услуги ID: ${editingServiceId}` : "Добавление новой позиции каталога СТО"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Название Услуги</label>
                    <input
                      type="text"
                      placeholder="Ремонт рулевой рейки"
                      value={serviceForm.name}
                      onChange={e => setServiceForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white border border-slate-250 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Категория</label>
                    <select
                      value={serviceForm.category}
                      onChange={e => setServiceForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white border border-slate-250 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500"
                    >
                      <option value="ТО и фильтры">ТО и фильтры</option>
                      <option value="Электрика">Электрика</option>
                      <option value="Ходовая">Ходовая</option>
                      <option value="Тормозная">Тормозная</option>
                      <option value="Двигатель">Двигатель</option>
                      <option value="Кондиционер">Кондиционер</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Базовая Стоимость (₽)</label>
                    <input
                      type="number"
                      value={serviceForm.price}
                      onChange={e => setServiceForm(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                      className="w-full px-3 py-1.5 bg-white border border-slate-250 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Продолжительность</label>
                    <input
                      type="text"
                      placeholder="1.5 ч"
                      value={serviceForm.duration}
                      onChange={e => setServiceForm(prev => ({ ...prev, duration: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white border border-slate-250 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Подробное описание работы</label>
                    <input
                      type="text"
                      placeholder="Введите список регламентных шагов..."
                      value={serviceForm.description}
                      onChange={e => setServiceForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white border border-slate-250 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <input
                    type="checkbox"
                    id="popular-form"
                    checked={serviceForm.popular}
                    onChange={e => setServiceForm(prev => ({ ...prev, popular: e.target.checked }))}
                    className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                  />
                  <label htmlFor="popular-form" className="text-xs text-slate-600 font-medium">Отметить как популярную на главной странице</label>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(null);
                      setShowAddServiceForm(false);
                      resetServiceForm();
                    }}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#121824] hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    {editingServiceId ? "Сохранить изменения" : "Добавить в каталог СТО"}
                  </button>
                </div>
              </form>
            )}

            {/* List of services in admin */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-mono text-slate-500 uppercase">
                    <th className="py-2.5 px-3">Название услуги СТО</th>
                    <th className="py-2.5 px-3">Категория</th>
                    <th className="py-2.5 px-3">Нормо-часы</th>
                    <th className="py-2.5 px-3">Базовая Стоимость</th>
                    <th className="py-2.5 px-3 text-right">Управление</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {services.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50/50">
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-800block">{s.name}</span>
                        {s.popular && (
                          <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[8px] font-mono font-bold uppercase">Поп</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-slate-500">{s.category}</td>
                      <td className="py-3 px-3 text-slate-500 font-mono">{s.duration}</td>
                      <td className="py-3 px-3 font-bold font-mono text-slate-900">{s.price.toLocaleString()} ₽</td>
                      <td className="py-3 px-3 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => handleEditServiceClick(s)}
                          className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg transition-colors inline-block"
                          title="Редактировать"
                        >
                          <Edit2 size={11} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Вы уверены, что хотите удалить услугу: "${s.name}"?`)) {
                              onDeleteService(s.id);
                            }
                          }}
                          className="p-1.5 border border-rose-100 bg-rose-50/10 hover:bg-rose-50 text-rose-500 rounded-lg transition-colors inline-block"
                          title="Удалить"
                        >
                          <Trash2 size={11} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reviews Moderation page */}
        {activeAdminTab === "reviews" && (
          <div className="space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-50 pb-3 flex items-center gap-2">
              <Star size={18} className="text-amber-500" />
              <span>Модерация и управление отзывами клиентов ({reviews.length})</span>
            </h3>

            {reviews.length === 0 ? (
              <div className="py-12 bg-slate-50 rounded-xl text-center text-slate-400 text-xs font-sans">
                Отзывов от клиентов пока нет.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(r => (
                  <div
                    key={r.id}
                    className={`border rounded-xl p-5 transition-all space-y-3 ${
                      r.approved ? "border-slate-100 bg-slate-50/10" : "border-amber-300 bg-amber-50/10"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{r.author}</h4>
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                            {r.carModel}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5 leading-none">
                          Создан: {r.createdAt}
                        </p>
                      </div>

                      {/* Stars count */}
                      <div className="flex items-center gap-4">
                        <div className="flex space-x-0.5 font-mono">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              size={12}
                              className={star <= r.rating ? "fill-amber-500 text-amber-500" : "text-slate-100"}
                            />
                          ))}
                        </div>

                        {/* Status badge */}
                        <span className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded font-bold uppercase ${
                          r.approved ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-700 animate-pulse"
                        }`}>
                          {r.approved ? "Опубликован" : "На проверке"}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 italic font-sans leading-relaxed">
                      "{r.comment}"
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {!r.approved ? (
                          <button
                            onClick={() => onUpdateReviewApproval(r.id, true)}
                            className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                          >
                            <Check size={12} /> Одобрить (Опубликовать)
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateReviewApproval(r.id, false)}
                            className="px-3 py-1 bg-slate-200 hover:bg-slate-350 text-slate-800 text-xs font-bold rounded-lg transition-colors"
                          >
                            Снять с публикации (Черновик)
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm("Вы действительно хотите удалить отзыв клиента?")) {
                              onDeleteReview(r.id);
                            }
                          }}
                          className="px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Trash2 size={12} /> Удалить
                        </button>
                      </div>

                      <span className="text-[10px] text-slate-350 font-mono uppercase">
                        id: {r.id}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Global Configuration settings tab */}
        {activeAdminTab === "config" && (
          <div className="space-y-8">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-50 pb-3 flex items-center gap-2 animate-pulse-slow">
              <MailCheck size={18} className="text-amber-500 animate-spin-slow" />
              <span>Параметры и Симулятор почтовых уведомлений СТО</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left hand Config settings */}
              <form onSubmit={handleConfigSubmit} className="lg:col-span-5 space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-150">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Почтовый адрес администратора (Email)</span>
                  <input
                    type="email"
                    value={configForm.adminEmail}
                    onChange={e => setConfigForm(prev => ({ ...prev, adminEmail: e.target.value }))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg outline-none text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 font-semibold"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="alerts_b"
                      checked={configForm.sendBookingAlerts}
                      onChange={e => setConfigForm(prev => ({ ...prev, sendBookingAlerts: e.target.checked }))}
                      className="rounded border-slate-350 text-amber-500 focus:ring-amber-500 mt-0.5"
                    />
                    <label htmlFor="alerts_b" className="text-xs text-slate-700 leading-snug">
                      <b>Новые записи на обслуживание:</b> Отправлять моментальное Email оповещение администратору.
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="alerts_r"
                      checked={configForm.sendReviewAlerts}
                      onChange={e => setConfigForm(prev => ({ ...prev, sendReviewAlerts: e.target.checked }))}
                      className="rounded border-slate-350 text-amber-500 focus:ring-amber-500 mt-0.5"
                    />
                    <label htmlFor="alerts_r" className="text-xs text-slate-700 leading-snug">
                      <b>Новые отзывы на модерацию:</b> Отправлять оповещение на почту для ручной проверки.
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    <Save size={14} /> Сохранить настройки СТО
                  </button>
                </div>
              </form>

              {/* Right hand email audit simulator logs */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex justify-between items-center bg-slate-55 pb-2 border-b border-slate-100">
                  <h4 className="text-xs font-mono uppercase font-bold text-slate-500">Симулятор журнала писем (Аудит email)</h4>
                  {emailLogs.length > 0 && (
                    <button
                      onClick={onClearEmailLogs}
                      className="text-[10px] text-rose-500 hover:underline hover:text-rose-400 transition-colors font-mono"
                    >
                      [ Очистить логи ]
                    </button>
                  )}
                </div>

                {emailLogs.length === 0 ? (
                  <div className="p-8 border border-dashed border-slate-200 text-center text-slate-400 font-sans text-xs rounded-xl">
                    Журнал писем пуст. Отправьте тестовую заявку в соседней вкладке или напишите отзыв для инициации e-mail.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {emailLogs.map(log => (
                      <div key={log.id} className="bg-slate-950 text-gray-200 p-4 rounded-lg font-mono text-[11px] leading-relaxed space-y-2 border border-slate-800">
                        <div className="flex justify-between text-yellow-500 border-b border-slate-800 pb-1.5 uppercase font-bold">
                          <span>Адресат: {log.recipient}</span>
                          <span>{log.sentAt.split("T")[1].split(".")[0]} UTC</span>
                        </div>
                        <p className="font-semibold text-white">Тема: {log.subject}</p>
                        <p className="text-gray-300 text-[10px] whitespace-pre-wrap">{log.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
