import React, { useState } from "react";
import { Service, Booking } from "../types";
import { Calendar, Clock, User, Phone, Mail, Car, CheckCircle2, AlertCircle, Wrench } from "lucide-react";

interface BookingFormProps {
  services: Service[];
  selectedServiceId: string;
  onBookingSuccess: () => void;
}

export default function BookingForm({ services, selectedServiceId, onBookingSuccess }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    carModel: "",
    serviceId: selectedServiceId || "",
    date: "",
    timeSlot: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Update serviceId of the form when changed via props
  React.useEffect(() => {
    if (selectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  // Available timeslots
  const TIME_SLOTS = [
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
  ];

  // Helper: check if chosen date is weekend or past
  const getMinDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim()) return setErrorMessage("Введите имя");
    if (!formData.phone.trim()) return setErrorMessage("Введите номер телефона");
    if (!formData.carModel.trim()) return setErrorMessage("Укажите марку и модель автомобиля");
    if (!formData.serviceId) return setErrorMessage("Выберите услугу из списка");
    if (!formData.date) return setErrorMessage("Выберите дату обслуживания");
    if (!formData.timeSlot) return setErrorMessage("Выберите удобное время");

    setIsLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          name: "",
          phone: "",
          email: "",
          carModel: "",
          serviceId: "",
          date: "",
          timeSlot: ""
        });
        setTimeout(() => {
          onBookingSuccess();
        }, 1500);
      } else {
        const errData = await response.json();
        setErrorMessage(errData.error || "Произошла ошибка при отправке заявки. Попробуйте еще раз.");
      }
    } catch (error) {
      setErrorMessage("Севеврная ошибка подключения. Пожалуйста, попробуйте позже.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 max-w-2xl mx-auto">
      {isSuccess ? (
        <div className="py-12 text-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 size={36} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Вы успешно записались!</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Ваша заявка принята и зарегистрирована в системе. Мы перезвоним вам в течение 10 минут для подтверждения времени!
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="text-amber-500" />
              <span>Онлайн-запись на обслуживание автомобиля</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Заполните простую форму ниже, чтобы забронировать удобный интервал времени.
            </p>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Имя */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Ваше Имя *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
                  <User size={16} />
                </span>
                <input
                  type="text"
                  placeholder="Иван Петров"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
                />
              </div>
            </div>

            {/* Телефон */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Контактный Телефон *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
                  <Phone size={16} />
                </span>
                <input
                  type="tel"
                  placeholder="+7 (9xx) xxx-xx-xx"
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
                />
              </div>
            </div>

            {/* Email (необязательно) */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Электронная Почта (email)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  placeholder="client@mail.ru"
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
                />
              </div>
            </div>

            {/* Автомобиль */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Марка и модель авто *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
                  <Car size={16} />
                </span>
                <input
                  type="text"
                  placeholder="Kia Rio III (2018)"
                  value={formData.carModel}
                  onChange={e => setFormData(prev => ({ ...prev, carModel: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
                />
              </div>
            </div>
          </div>

          {/* Выбор услуги */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
              Необходимая Услуга *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none animate-bounce-slow">
                <Wrench size={16} />
              </span>
              <select
                value={formData.serviceId}
                onChange={e => setFormData(prev => ({ ...prev, serviceId: e.target.value }))}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans appearance-none"
              >
                <option value="">-- Выберите услугу СТО --</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.price.toLocaleString("ru-RU")} ₽)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {/* Дата */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Желаемая Дата *
              </label>
              <input
                type="date"
                min={getMinDateString()}
                value={formData.date}
                onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
              />
            </div>

            {/* Шаг времени */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                Желаемое Время *
              </label>
              <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto p-1.5 border border-slate-100 bg-slate-50/50 rounded-xl">
                {TIME_SLOTS.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, timeSlot: slot }))}
                    className={`py-1.5 text-xs font-mono font-medium rounded-lg border transition-all ${
                      formData.timeSlot === slot
                        ? "bg-amber-500 border-amber-500 text-slate-950 font-bold shadow-sm"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
            <CheckCircle2 size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Нажимая кнопку «Подтвердить запись», вы соглашаетесь с условиями обработки персональных данных и регламентами автосервиса СТО АвтоДок. Машину можно сдать в ремонт заранее, ключ-в-ключ.
            </p>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-5 text-sm font-bold text-slate-950 rounded-xl transition-all ${
              isLoading
                ? "bg-slate-200 cursor-not-allowed text-slate-400"
                : "bg-amber-500 hover:bg-amber-400 shadow-md hover:shadow-lg transform active:scale-[0.98]"
            }`}
          >
            {isLoading ? "Регистрация заявки на сервере..." : "Подтвердить запись на обслуживание"}
          </button>
        </form>
      )}
    </div>
  );
}
