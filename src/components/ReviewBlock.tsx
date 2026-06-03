import React, { useState } from "react";
import { Review } from "../types";
import { Star, MessageSquareCode, CheckCircle, Sparkles, UserCheck2 } from "lucide-react";

interface ReviewBlockProps {
  reviews: Review[];
  onSubmitReview: (review: Omit<Review, "id" | "approved" | "createdAt">) => Promise<boolean>;
}

export default function ReviewBlock({ reviews, onSubmitReview }: ReviewBlockProps) {
  const [formData, setFormData] = useState({
    author: "",
    carModel: "",
    rating: 5,
    comment: ""
  });

  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  // Calculate Average Rating statistics
  const averageRating = reviews.length > 0
    ? Number((reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1))
    : 5;

  const countByRating = (rVal: number) => reviews.filter(r => r.rating === rVal).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!formData.author.trim()) return setErrorText("Укажите Ваше Имя");
    if (!formData.carModel.trim()) return setErrorText("Введите модель Вашего авто");
    if (!formData.comment.trim()) return setErrorText("Напишите текст отзыва");

    setIsSubmitting(true);
    const success = await onSubmitReview(formData);
    setIsSubmitting(false);

    if (success) {
      setSubmitSuccess(true);
      setFormData({ author: "", carModel: "", rating: 5, comment: "" });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } else {
      setErrorText("Что-то пошло не так при сохранении отзыва. Пожалуйста, попробуйте еще раз.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro and Metrics dashboard box */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 text-center pb-6 md:pb-0 md:border-r border-slate-100">
          <div className="text-4xl md:text-5xl font-black text-amber-500 font-mono">
            {averageRating}
          </div>
          <div className="flex justify-center items-center space-x-0.5 my-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={14}
                className={s <= Math.round(averageRating) ? "fill-amber-500 text-amber-500" : "text-gray-250"}
              />
            ))}
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Средняя оценка на основе {reviews.length} отзывов
          </p>
        </div>

        {/* Rating Breakdown Bars */}
        <div className="md:col-span-4 space-y-1.5 px-4">
          {[5, 4, 3, 2, 1].map((ratingVal) => {
            const count = countByRating(ratingVal);
            const percent = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={ratingVal} className="flex items-center text-xs text-slate-500 gap-2">
                <span className="w-3 font-mono text-slate-700">{ratingVal}</span>
                <span className="text-amber-500 font-bold">★</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-6 text-right text-slate-400 font-mono">{count}</span>
              </div>
            );
          })}
        </div>

        {/* Brand Promise Callout */}
        <div className="md:col-span-4 bg-slate-50 border border-slate-100 rounded-xl p-4 text-center md:text-left space-y-1.5">
          <h4 className="font-semibold text-slate-800 text-xs flex items-center justify-center md:justify-start gap-1">
            <Sparkles size={12} className="text-amber-500" />
            <span>Прозрачность и доверие</span>
          </h4>
          <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
            Мы собираем реальные отзывы клиентов. Все проходящие модерацию комментарии проверяются по заказ-нарядам во избежание заказных накруток.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left hand review feed */}
        <div className="lg:col-span-8 space-y-4">
          <div className="font-mono text-xs uppercase text-slate-400 font-semibold tracking-wider flex items-center gap-1.5 pl-1">
            <MessageSquareCode size={13} />
            <span>Реальные Отзывы ({reviews.length})</span>
          </div>

          {reviews.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-center text-slate-400">
              <p className="font-bold">Пока нет одобренных отзывов</p>
              <p className="text-xs text-slate-400 mt-1">
                Станьте первым, оставив свой развернутый отзыв о качестве выполненных ремонтных работ!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                        {r.author}
                        <span className="text-xs bg-slate-100 text-slate-500 font-normal px-2 py-0.5 rounded font-sans">
                          {r.carModel}
                        </span>
                      </h4>
                      <p className="text-[10px] text-slate-350 font-mono mt-0.5">
                        {new Date(r.createdAt).toLocaleDateString("ru-RU", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })}
                      </p>
                    </div>

                    <div className="flex space-x-0.5 bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={11}
                          className={star <= r.rating ? "fill-amber-500 text-amber-500" : "text-slate-200"}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans whitespace-pre-wrap">
                    {r.comment}
                  </p>
                  
                  <div className="pt-2 border-t border-slate-50 flex justify-between text-[10px] text-slate-350 font-mono uppercase">
                    <span className="flex items-center gap-1 text-green-600">
                      <UserCheck2 size={12} /> Клиент АвтоДок подтвержден
                    </span>
                    <span>id: {r.id}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right hand review form */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4 sticky top-28">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Оставить свой отзыв</h3>
            <p className="text-xxs text-slate-400 mt-0.5 leading-relaxed">
              Ваш честный отзыв поможет нам улучшать качество услуг, а другим автолюбителям — определиться с выбором СТО!
            </p>
          </div>

          {submitSuccess ? (
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-center space-y-2 animate-fade-in">
              <CheckCircle className="text-emerald-500 mx-auto" size={24} />
              <h4 className="font-bold text-slate-900 text-xs text-emerald-700">Отзыв успешно отправлен!</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                Спасибо большое! Отзыв направлен администратору на модерацию и появится на сайте после сверки его параметров.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorText && (
                <div className="bg-rose-50 border border-rose-100 text-rose-600 p-2.5 rounded-lg text-xxs leading-snug">
                  {errorText}
                </div>
              )}

              {/* Author name */}
              <div className="space-y-1">
                <label className="text-xxs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                  Ваше Имя *
                </label>
                <input
                  type="text"
                  placeholder="Константин В."
                  value={formData.author}
                  onChange={e => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/5 transition-all font-sans"
                />
              </div>

              {/* Car model */}
              <div className="space-y-1">
                <label className="text-xxs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                  Ваш Автомобиль *
                </label>
                <input
                  type="text"
                  placeholder="Renault Duster 2.0"
                  value={formData.carModel}
                  onChange={e => setFormData(prev => ({ ...prev, carModel: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/5 transition-all font-sans"
                />
              </div>

              {/* Interactive stars selection block */}
              <div className="space-y-1">
                <label className="text-xxs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                  Ваша Оценка Работы *
                </label>
                <div className="flex items-center space-x-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isFilled = hoverRating !== null ? starVal <= hoverRating : starVal <= formData.rating;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, rating: starVal }))}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="text-xl transition-transform hover:scale-125 focus:outline-none"
                      >
                        <Star
                          size={18}
                          className={isFilled ? "fill-amber-500 text-amber-500" : "text-slate-200"}
                        />
                      </button>
                    );
                  })}
                  <span className="text-xs font-mono font-bold text-slate-500 pl-2">
                    {hoverRating !== null ? hoverRating : formData.rating} из 5
                  </span>
                </div>
              </div>

              {/* Comment text */}
              <div className="space-y-1">
                <label className="text-xxs font-mono uppercase text-slate-400 font-semibold tracking-wider block">
                  Текст Отзыва *
                </label>
                <textarea
                  rows={4}
                  placeholder=" Опишите, какие виды ремонта делали, качество работы, вежливость мастеров, цены..."
                  value={formData.comment}
                  onChange={e => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/5 transition-all font-sans resize-none"
                />
              </div>

              {/* Button Submit review */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-2 px-4 text-xs font-semibold text-slate-950 rounded-lg transition-all ${
                  isSubmitting
                    ? "bg-slate-200 cursor-not-allowed text-slate-400"
                    : "bg-amber-500 hover:bg-amber-400 active:scale-[0.98] shadow-sm hover:shadow"
                }`}
              >
                {isSubmitting ? "Отправка отзыва..." : "Отправить отзыв на СТО"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
