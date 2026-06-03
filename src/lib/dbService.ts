import { supabase } from "https://nwudpwtgjisuoafzlmhl.supabase.co/rest";
import { Service, Booking, Review, PortfolioItem, SystemConfig, EmailLog } from "sb_publishable_Pgtj23C2-T8nnftI68vBgg_b7sLTLGh";

// Seed data to populate localStorage if Supabase is offline or not configured yet
const SEED_SERVICES: Service[] = [
  {
    id: "s1",
    name: "Замена моторного масла и фильтра",
    category: "ТО и фильтры",
    price: 1500,
    duration: "1 ч",
    description: "Полная замена моторного масла класса премиум, масляного фильтра и уплотнительной медной шайбы сливной пробки. Проверка уровней технических жидкостей в подарок.",
    popular: true
  },
  {
    id: "s2",
    name: "Компьютерная диагностика ЭБУ",
    category: "Электрика",
    price: 1200,
    duration: "45 мин",
    description: "Сканирование кодов неисправностей всех электронных систем автомобиля (двигатель, АКПП, ABS, SRS и др.) профессиональным мультимарочным сканером, расшифровка ошибок и сброс сервисного интервала.",
    popular: true
  },
  {
    id: "s3",
    name: "Регулировка сход-развала 3D",
    category: "Ходовая",
    price: 2500,
    duration: "1 ч",
    description: "Проверка и высокоточная регулировка углов установки колес передней и задней осей на современном 3D-стенде с оптическими мишенями. Улучшает управляемость и уменьшает износ шин.",
    popular: true
  },
  {
    id: "s4",
    name: "Замена передних тормозных колодок",
    category: "Тормозная",
    price: 1800,
    duration: "1 ч",
    description: "Снятие старых колодок, очистка скоб суппорта, нанесение противоскрипной смазки на торцы новых колодок, смазка направляющих суппорта специальным термостойким составом. Оценка износа тормозных дисков.",
    popular: true
  },
  {
    id: "s5",
    name: "Ремонт подвески (замена рычага)",
    category: "Ходовая",
    price: 2200,
    duration: "1.5 ч",
    description: "Профессиональный демонтаж изношенного рычага подвески, запрессовка новых сайлентблоков или установка рычага в сборе. Рекомендуется обязательный последующий сход-развал.",
    popular: false
  },
  {
    id: "s6",
    name: "Чистка дроссельной заслонки",
    category: "Двигатель",
    price: 1500,
    duration: "1 ч",
    description: "Снятие дроссельного узла, очистка от нагара и масляных отложений специализированными составами, последующая компьютерная адаптация (обучение) заслонки.",
    popular: false
  },
  {
    id: "s7",
    name: "Аппаратная заправка автокондиционера",
    category: "Кондиционер",
    price: 2000,
    duration: "1 ч",
    description: "Откачка старого хладагента, вакуумирование системы для удаления влаги, проверка на герметичность, заправка точного объема фреона R134a и свежего синтетического масла с УФ-красителем.",
    popular: true
  },
  {
    id: "s8",
    name: "Замена свечей зажигания (4 шт.)",
    category: "Двигатель",
    price: 1200,
    duration: "40 мин",
    description: "Демонтаж катушек зажигания, аккуратный выкручивание старых свечей, контроль состояния свечных колодцев, установка новых качественных свечей с соответствующим моментом затяжки.",
    popular: false
  }
];

const SEED_PORTFOLIO: PortfolioItem[] = [
  {
    id: "p1",
    title: "Профессиональная полировка фар",
    description: "Устранили глубокую мутность, желтизну и царапины на передних фарах автомобиля Kia Rio. Вернули заводскую прозрачность фар, что увеличило яркость головного света на 45%. Дополнительно покрыли фары защитным полиуретановым лаком.",
    category: "Детейлинг",
    imageBefore: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=600&auto=format&fit=crop",
    serviceCost: 3500,
    duration: "2.5 ч"
  },
  {
    id: "p2",
    title: "Капитальная очистка подкапотного пространства",
    description: "Комплексная очистка двигателя автомобиля Audi Q5 от масляных отложений, грязи и налетов солей. Использовали диэлектрический гель для защиты электропроводки и деликатный пар под давлением. Весь пластик обработан консервантом с гидрофобным эффектом.",
    category: "Двигатель",
    imageBefore: "https://images.unsplash.com/photo-1617469167446-80e3ae1a3bdc?q=80&w=600&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=600&auto=format&fit=crop",
    serviceCost: 6000,
    duration: "4 ч"
  },
  {
    id: "p3",
    title: "Замена тормозных дисков и суппортов",
    description: "Приехал BMW X5 со свистом при торможении и биением руля. Были заменены передние изношенные перфорированные диски на вентилируемые Brembo, проведена полная переборка суппортов, окраска в спортивный красный цвет и прокачка тормозной системы.",
    category: "Тормозная",
    imageBefore: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=600&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop",
    serviceCost: 14500,
    duration: "3.5 ч"
  }
];

const SEED_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Сергей Николаевич",
    carModel: "Toyota Camry v75",
    rating: 5,
    comment: "Приезжал на Сход-Развал 3D. Машину тянуло вправо после попадания в яму. Мастер Антон быстро выставил все углы, руль теперь стоит прямо. Оборудование новое, экраны показывают всё до десятых градуса. Очень доволен, СТО рекомендую!",
    approved: true,
    createdAt: "2026-05-28T14:22:00Z"
  },
  {
    id: "r2",
    author: "Анна Мельникова",
    carModel: "Hyundai Solaris",
    rating: 5,
    comment: "Огромное спасибо ребятам за оперативность! Делала замену масла и свечей перед дальней поездкой. Четко записали на 9 утра, приняли без опозданий, сделали всё при мне за 40 минут. Плюс бесплатно проверили тормозуху и антифриз.",
    approved: true,
    createdAt: "2026-06-01T10:15:00Z"
  },
  {
    id: "r3",
    author: "Максим Громов",
    carModel: "Skoda Octavia A7",
    rating: 4,
    comment: "Хороший сервис, профессиональный подход. Менял здесь колодки передние и рычаги подвески. Цены адекватные, не накручивают лишнего. Единственный минус — задержали выдачу автомобиля на 20 минут, но извинились. Буду обращаться еще.",
    approved: true,
    createdAt: "2026-06-02T16:40:00Z"
  },
  {
    id: "r4",
    author: "Дмитрий В.",
    carModel: "Ford Focus 3",
    rating: 5,
    comment: "Устранили плавающие обороты двигателя! До этого был в двух других сервисах, разводили на замену бензонасоса. Здесь же диагност Алексей почистил дроссель и сделал адаптацию. Проблема ушла, заплатил всего 1500 рублей! Спасибо за честность!",
    approved: false,
    createdAt: "2026-06-03T09:05:00Z"
  }
];

const SEED_BOOKINGS: Booking[] = [
  {
    id: "b1",
    name: "Владислав",
    phone: "+7 (911) 234-56-78",
    email: "vlad@example.com",
    carModel: "Volkswagen Tiguan",
    serviceId: "s1",
    date: "2026-06-04",
    timeSlot: "10:00",
    status: "confirmed",
    adminComment: "Запчасти (масло Shell 5W-30 и оригинальный фильтр) в наличии на складе.",
    createdAt: "2026-06-02T11:20:00Z"
  },
  {
    id: "b2",
    name: "Екатерина",
    phone: "+7 (921) 987-65-43",
    email: "katya_99@example.com",
    carModel: "Kia Sportage",
    serviceId: "s7",
    date: "2026-06-04",
    timeSlot: "14:00",
    status: "pending",
    adminComment: "",
    createdAt: "2026-06-03T12:00:00Z"
  }
];

const SEED_CONFIG: SystemConfig = {
  adminEmail: "damir030713@gmail.com",
  sendBookingAlerts: true,
  sendReviewAlerts: true
};

// Help helper for random keys
const generateId = (prefix: string = "id") => {
  return `${prefix}_${Math.random().toString(36).substring(2, 11)}`;
};

// Local storage helpers
function getLocal<T>(key: string, defaultValue: T): T {
  const value = localStorage.getItem(key);
  if (!value) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    return defaultValue;
  }
}

function setLocal<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Global state simulation for notifications / emails in client-side fallback
const getEmailLogsLocal = (): EmailLog[] => getLocal<EmailLog[]>("autodoc_email_logs", []);
const saveEmailLogLocal = (recipient: string, subject: string, body: string) => {
  const logs = getEmailLogsLocal();
  const newLog: EmailLog = {
    id: generateId("email"),
    recipient,
    subject,
    body,
    sentAt: new Date().toISOString()
  };
  logs.unshift(newLog);
  setLocal("autodoc_email_logs", logs);
  return newLog;
};

// DB Service Interface
export const dbService = {
  // SERVICES
  async getServices(): Promise<Service[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("name", { ascending: true });
      if (!error && data) return data as Service[];
      console.error("Supabase getServices error:", error);
    }
    return getLocal<Service[]>("autodoc_services", SEED_SERVICES);
  },

  async addService(service: Omit<Service, "id">): Promise<Service> {
    const newService: Service = { ...service, id: generateId("s") };
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .insert([newService])
        .select()
        .single();
      if (!error && data) return data as Service;
      console.error("Supabase addService error:", error);
    }
    const current = getLocal<Service[]>("autodoc_services", SEED_SERVICES);
    current.push(newService);
    setLocal("autodoc_services", current);
    return newService;
  },

  async updateService(id: string, updates: Partial<Service>): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("services")
        .update(updates)
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase updateService error:", error);
    }
    const current = getLocal<Service[]>("autodoc_services", SEED_SERVICES);
    const index = current.findIndex(s => s.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...updates };
      setLocal("autodoc_services", current);
      return true;
    }
    return false;
  },

  async deleteService(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("services")
        .delete()
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase deleteService error:", error);
    }
    const current = getLocal<Service[]>("autodoc_services", SEED_SERVICES);
    const filtered = current.filter(s => s.id !== id);
    setLocal("autodoc_services", filtered);
    return true;
  },

  // BOOKINGS
  async getBookings(): Promise<Booking[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("createdAt", { ascending: false });
      if (!error && data) return data as Booking[];
      console.error("Supabase getBookings error:", error);
    }
    return getLocal<Booking[]>("autodoc_bookings", SEED_BOOKINGS);
  },

  async addBooking(booking: Omit<Booking, "id" | "status" | "createdAt">): Promise<Booking> {
    const newBooking: Booking = {
      ...booking,
      id: generateId("b"),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    // Save of Audit Mail Notification Simulation
    const sysConfig = await this.getConfig();
    if (sysConfig.sendBookingAlerts && sysConfig.adminEmail) {
      const emailSubject = `[СТО АВТОДОК] Новая запись на автосервис: ${newBooking.name}`;
      const emailBody = `Здравствуйте, Администратор СТО!\n\nПолучена новая электронная запись на обслуживание:\n- Имя клиента: ${newBooking.name}\n- Телефон: ${newBooking.phone}\n- Марка/Модель авто: ${newBooking.carModel}\n- Дата и Слоты: ${newBooking.date} / ${newBooking.timeSlot}\n- Код запрашиваемой услуги: ${newBooking.serviceId}\n\nПожалуйста, свяжитесь с клиентом для подтверждения записи.`;
      await this.addEmailLog(sysConfig.adminEmail, emailSubject, emailBody);
    }

    if (supabase) {
      const { data, error } = await supabase
        .from("bookings")
        .insert([newBooking])
        .select()
        .single();
      if (!error && data) return data as Booking;
      console.error("Supabase addBooking error:", error);
    }

    const current = getLocal<Booking[]>("autodoc_bookings", SEED_BOOKINGS);
    current.unshift(newBooking);
    setLocal("autodoc_bookings", current);
    return newBooking;
  },

  async updateBooking(id: string, updates: Partial<Booking>): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("bookings")
        .update(updates)
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase updateBooking error:", error);
    }
    const current = getLocal<Booking[]>("autodoc_bookings", SEED_BOOKINGS);
    const index = current.findIndex(b => b.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...updates };
      setLocal("autodoc_bookings", current);
      return true;
    }
    return false;
  },

  async deleteBooking(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase deleteBooking error:", error);
    }
    const current = getLocal<Booking[]>("autodoc_bookings", SEED_BOOKINGS);
    const filtered = current.filter(b => b.id !== id);
    setLocal("autodoc_bookings", filtered);
    return true;
  },

  // REVIEWS
  async getReviews(isAdmin: boolean = false): Promise<Review[]> {
    if (supabase) {
      let query = supabase.from("reviews").select("*").order("createdAt", { ascending: false });
      if (!isAdmin) {
        query = query.eq("approved", true);
      }
      const { data, error } = await query;
      if (!error && data) return data as Review[];
      console.error("Supabase getReviews error:", error);
    }
    const allReviews = getLocal<Review[]>("autodoc_reviews", SEED_REVIEWS);
    if (isAdmin) return allReviews;
    return allReviews.filter(r => r.approved);
  },

  async addReview(review: Omit<Review, "id" | "approved" | "createdAt">): Promise<Review> {
    const newReview: Review = {
      ...review,
      id: generateId("r"),
      approved: false, // Moderated by default
      createdAt: new Date().toISOString()
    };

    const sysConfig = await this.getConfig();
    if (sysConfig.sendReviewAlerts && sysConfig.adminEmail) {
      const emailSubject = `[СТО АВТОДОК] Новый отзыв ожидает модерации от ${newReview.author}`;
      const emailBody = `Здравствуйте, Администратор СТО!\n\nПолучен новый отзыв, ожидающий предварительной модерации:\n- Автор: ${newReview.author}\n- Автомобиль: ${newReview.carModel}\n- Оценка: ${newReview.rating} / 5\n- Текст отзыва: "${newReview.comment}"\n\nПерейдите в административную панель, чтобы опубликовать или отклонить отзыв.`;
      await this.addEmailLog(sysConfig.adminEmail, emailSubject, emailBody);
    }

    if (supabase) {
      const { data, error } = await supabase
        .from("reviews")
        .insert([newReview])
        .select()
        .single();
      if (!error && data) return data as Review;
      console.error("Supabase addReview error:", error);
    }

    const current = getLocal<Review[]>("autodoc_reviews", SEED_REVIEWS);
    current.unshift(newReview);
    setLocal("autodoc_reviews", current);
    return newReview;
  },

  async updateReviewApproval(id: string, approved: boolean): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("reviews")
        .update({ approved })
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase updateReviewApproval error:", error);
    }
    const current = getLocal<Review[]>("autodoc_reviews", SEED_REVIEWS);
    const index = current.findIndex(r => r.id === id);
    if (index !== -1) {
      current[index].approved = approved;
      setLocal("autodoc_reviews", current);
      return true;
    }
    return false;
  },

  async deleteReview(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", id);
      if (!error) return true;
      console.error("Supabase deleteReview error:", error);
    }
    const current = getLocal<Review[]>("autodoc_reviews", SEED_REVIEWS);
    const filtered = current.filter(r => r.id !== id);
    setLocal("autodoc_reviews", filtered);
    return true;
  },

  // PORTFOLIO
  async getPortfolio(): Promise<PortfolioItem[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from("portfolio")
        .select("*")
        .order("id", { ascending: true });
      if (!error && data) return data as PortfolioItem[];
      console.error("Supabase getPortfolio error:", error);
    }
    return getLocal<PortfolioItem[]>("autodoc_portfolio", SEED_PORTFOLIO);
  },

  // CONFIG
  async getConfig(): Promise<SystemConfig> {
    if (supabase) {
      const { data, error } = await supabase
        .from("system_config")
        .select("*")
        .eq("id", "default")
        .maybeSingle();
      if (!error && data) return data as SystemConfig;
      if (error) console.error("Supabase getConfig error:", error);
      
      // If none exists but we logged in, write default config
      if (!data && !error && supabase) {
        await supabase.from("system_config").insert([{ id: "default", ...SEED_CONFIG }]);
      }
    }
    return getLocal<SystemConfig>("autodoc_config", SEED_CONFIG);
  },

  async updateConfig(newConfig: SystemConfig): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("system_config")
        .upsert({ id: "default", ...newConfig });
      if (!error) return true;
      console.error("Supabase updateConfig error:", error);
    }
    setLocal("autodoc_config", newConfig);
    return true;
  },

  // EMAIL LOGS (for admin simulator)
  async getEmailLogs(): Promise<EmailLog[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from("email_logs")
        .select("*")
        .order("sentAt", { ascending: false });
      if (!error && data) return data as EmailLog[];
      console.error("Supabase getEmailLogs error:", error);
    }
    return getEmailLogsLocal();
  },

  async addEmailLog(recipient: string, subject: string, body: string): Promise<EmailLog> {
    const newLog: EmailLog = {
      id: generateId("email"),
      recipient,
      subject,
      body,
      sentAt: new Date().toISOString()
    };
    if (supabase) {
      const { error } = await supabase
        .from("email_logs")
        .insert([newLog]);
      if (!error) return newLog;
      console.error("Supabase addEmailLog error:", error);
    }
    return saveEmailLogLocal(recipient, subject, body);
  },

  async clearEmailLogs(): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from("email_logs")
        .delete()
        .neq("id", ""); // Delete all
      if (!error) return true;
      console.error("Supabase clearEmailLogs error:", error);
    }
    setLocal("autodoc_email_logs", []);
    return true;
  }
};
