import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { Service, Booking, Review, PortfolioItem, SystemConfig, EmailLog } from "./src/types";

// Seed data
const INITIAL_SERVICES: Service[] = [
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

const INITIAL_PORTFOLIO: PortfolioItem[] = [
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

const INITIAL_REVIEWS: Review[] = [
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

const INITIAL_BOOKINGS: Booking[] = [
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
  },
  {
    id: "b3",
    name: "Игорь",
    phone: "+7 (999) 777-88-99",
    carModel: "Lada Vesta Cross",
    serviceId: "s3",
    date: "2026-06-05",
    timeSlot: "12:00",
    status: "pending",
    adminComment: "",
    createdAt: "2026-06-03T14:45:00Z"
  }
];

const INITIAL_CONFIG: SystemConfig = {
  adminEmail: "damir030713@gmail.com",
  sendBookingAlerts: true,
  sendReviewAlerts: true
};

const DB_PATH = path.join(process.cwd(), "db.json");

interface DatabaseStructure {
  services: Service[];
  portfolio: PortfolioItem[];
  reviews: Review[];
  bookings: Booking[];
  config: SystemConfig;
  emailLogs: EmailLog[];
}

function loadDatabase(): DatabaseStructure {
  if (fs.existsSync(DB_PATH)) {
    try {
      const data = fs.readFileSync(DB_PATH, "utf8");
      return JSON.parse(data);
    } catch (e) {
      console.error("Error reading database file, using defaults:", e);
    }
  }

  // File does not exist or error reading, seed it
  const db: DatabaseStructure = {
    services: INITIAL_SERVICES,
    portfolio: INITIAL_PORTFOLIO,
    reviews: INITIAL_REVIEWS,
    bookings: INITIAL_BOOKINGS,
    config: INITIAL_CONFIG,
    emailLogs: []
  };
  saveDatabase(db);
  return db;
}

function saveDatabase(db: DatabaseStructure) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
  } catch (e) {
    console.error("Error writing to database:", e);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Load database
  let db = loadDatabase();

  // Helper function to simulate sending email
  function logSimulatedEmail(subject: string, body: string, actionName: string) {
    if (!db.config.adminEmail) return;
    const newLog: EmailLog = {
      id: "email_" + Math.random().toString(36).substring(2, 11),
      recipient: db.config.adminEmail,
      subject: `[СТО АВТОДОК] ${subject}`,
      body: body,
      sentAt: new Date().toISOString()
    };
    db.emailLogs.unshift(newLog);
    saveDatabase(db);
    console.log(`[SIMULATED EMAIL SENT TO ${db.config.adminEmail}]: ${subject}`);
  }

  // --- API ENDPOINTS ---

  // Services
  app.get("/api/services", (req, res) => {
    res.json(db.services);
  });

  app.post("/api/services", (req, res) => {
    const { name, category, price, duration, description, popular } = req.body;
    if (!name || !category || typeof price !== "number" || !duration) {
      return res.status(400).json({ error: "Missing required service parameters" });
    }

    const newService: Service = {
      id: "s_" + Math.random().toString(36).substring(2, 11),
      name,
      category,
      price,
      duration,
      description: description || "",
      popular: !!popular
    };

    db.services.push(newService);
    saveDatabase(db);
    res.status(211).json(newService);
  });

  app.put("/api/services/:id", (req, res) => {
    const { id } = req.params;
    const index = db.services.findIndex(s => s.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Service not found" });
    }

    const { name, category, price, duration, description, popular } = req.body;
    db.services[index] = {
      ...db.services[index],
      name: name ?? db.services[index].name,
      category: category ?? db.services[index].category,
      price: typeof price === "number" ? price : db.services[index].price,
      duration: duration ?? db.services[index].duration,
      description: description ?? db.services[index].description,
      popular: popular ?? db.services[index].popular
    };

    saveDatabase(db);
    res.json(db.services[index]);
  });

  app.delete("/api/services/:id", (req, res) => {
    const { id } = req.params;
    const initialLength = db.services.length;
    db.services = db.services.filter(s => s.id !== id);
    
    if (db.services.length === initialLength) {
      return res.status(404).json({ error: "Service not found" });
    }

    saveDatabase(db);
    res.json({ success: true, id });
  });

  // Bookings
  app.get("/api/bookings", (req, res) => {
    // Return all bookings
    res.json(db.bookings);
  });

  app.post("/api/bookings", (req, res) => {
    const { name, phone, email, carModel, serviceId, date, timeSlot } = req.body;
    if (!name || !phone || !carModel || !serviceId || !date || !timeSlot) {
      return res.status(400).json({ error: "Не все поля заполнены для записи" });
    }

    const matchedService = db.services.find(s => s.id === serviceId);
    const serviceName = matchedService ? matchedService.name : "Неизвестная услуга";

    const newBooking: Booking = {
      id: "b_" + Math.random().toString(36).substring(2, 11),
      name,
      phone,
      email: email || "",
      carModel,
      serviceId,
      date,
      timeSlot,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    db.bookings.unshift(newBooking);
    saveDatabase(db);

    // Simulated email warning alert
    if (db.config.sendBookingAlerts) {
      const emailSubject = `Новая заявка на запись #${newBooking.id}`;
      const emailBody = `Здравствуйте, Администратор СТО!\n\nПолучена новая заявка на обслуживание:\n` +
        `- Клиент: ${newBooking.name}\n` +
        `- Телефон: ${newBooking.phone}\n` +
        `- Email: ${newBooking.email || "не указан"}\n` +
        `- Автомобиль: ${newBooking.carModel}\n` +
        `- Услуга: ${serviceName}\n` +
        `- Желаемая дата: ${newBooking.date}\n` +
        `- Желаемое время: ${newBooking.timeSlot}\n\n` +
        `Пожалуйста, авторизуйтесь в административной панели СТО АвтоДок для подтверждения записи.`;

      logSimulatedEmail(emailSubject, emailBody, "booking");
    }

    res.status(211).json(newBooking);
  });

  app.put("/api/bookings/:id", (req, res) => {
    const { id } = req.params;
    const index = db.bookings.findIndex(b => b.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Запись не найдена" });
    }

    const { status, adminComment } = req.body;
    if (status) db.bookings[index].status = status;
    if (adminComment !== undefined) db.bookings[index].adminComment = adminComment;

    saveDatabase(db);
    res.json(db.bookings[index]);
  });

  app.delete("/api/bookings/:id", (req, res) => {
    const { id } = req.params;
    const initialLength = db.bookings.length;
    db.bookings = db.bookings.filter(b => b.id !== id);

    if (db.bookings.length === initialLength) {
      return res.status(404).json({ error: "Запись не найдена" });
    }

    saveDatabase(db);
    res.json({ success: true, id });
  });

  // Reviews
  app.get("/api/reviews", (req, res) => {
    // Clients only see approved reviews. Admin can see all (can filter in admin dashboard).
    const isAdmin = req.query.admin === "true";
    if (isAdmin) {
      res.json(db.reviews);
    } else {
      res.json(db.reviews.filter(r => r.approved));
    }
  });

  app.post("/api/reviews", (req, res) => {
    const { author, carModel, rating, comment } = req.body;
    if (!author || !carModel || typeof rating !== "number" || !comment) {
      return res.status(400).json({ error: "Все поля отзыва обязательны для заполнения" });
    }

    const newReview: Review = {
      id: "r_" + Math.random().toString(36).substring(2, 11),
      author,
      carModel,
      rating: Math.max(1, Math.min(5, rating)),
      comment,
      approved: false, // Default requires admin moderation!
      createdAt: new Date().toISOString()
    };

    db.reviews.unshift(newReview);
    saveDatabase(db);

    // Log admin notification
    if (db.config.sendReviewAlerts) {
      const emailSubject = `Новый отзыв ожидает модерации от ${newReview.author}`;
      const emailBody = `Здравствуйте, Администратор СТО!\n\nПолучен новый отзыв, ожидающий предварительной модерации:\n` +
        `- Автор: ${newReview.author}\n` +
        `- Автомобиль: ${newReview.carModel}\n` +
        `- Оценка: ${newReview.rating} / 5\n` +
        `- Текст отзыва: "${newReview.comment}"\n\n` +
        `Перейдите в административную панель, чтобы опубликовать или отклонить отзыв.`;

      logSimulatedEmail(emailSubject, emailBody, "review");
    }

    res.status(211).json(newReview);
  });

  app.put("/api/reviews/:id", (req, res) => {
    const { id } = req.params;
    const index = db.reviews.findIndex(r => r.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Отзыв не найден" });
    }

    const { approved, comment, rating } = req.body;
    if (approved !== undefined) db.reviews[index].approved = approved;
    if (comment !== undefined) db.reviews[index].comment = comment;
    if (rating !== undefined) db.reviews[index].rating = rating;

    saveDatabase(db);
    res.json(db.reviews[index]);
  });

  app.delete("/api/reviews/:id", (req, res) => {
    const { id } = req.params;
    const initialLength = db.reviews.length;
    db.reviews = db.reviews.filter(r => r.id !== id);

    if (db.reviews.length === initialLength) {
      return res.status(404).json({ error: "Отзыв не найден" });
    }

    saveDatabase(db);
    res.json({ success: true, id });
  });

  // Portfolio Entries
  app.get("/api/portfolio", (req, res) => {
    res.json(db.portfolio);
  });

  app.post("/api/portfolio", (req, res) => {
    const { title, description, category, imageBefore, imageAfter, serviceCost, duration } = req.body;
    if (!title || !description || !category || !imageBefore || !imageAfter) {
      return res.status(400).json({ error: "Все поля работы из портфолио обязательны к заполнению" });
    }

    const newItem: PortfolioItem = {
      id: "p_" + Math.random().toString(36).substring(2, 11),
      title,
      description,
      category,
      imageBefore,
      imageAfter,
      serviceCost: serviceCost ? Number(serviceCost) : undefined,
      duration: duration || ""
    };

    db.portfolio.unshift(newItem);
    saveDatabase(db);
    res.status(211).json(newItem);
  });

  app.delete("/api/portfolio/:id", (req, res) => {
    const { id } = req.params;
    const initialLength = db.portfolio.length;
    db.portfolio = db.portfolio.filter(p => p.id !== id);

    if (db.portfolio.length === initialLength) {
      return res.status(404).json({ error: "Работа не найдена" });
    }

    saveDatabase(db);
    res.json({ success: true, id });
  });

  // Config Endpoints
  app.get("/api/config", (req, res) => {
    res.json(db.config);
  });

  app.put("/api/config", (req, res) => {
    const { adminEmail, sendBookingAlerts, sendReviewAlerts } = req.body;
    if (adminEmail !== undefined) db.config.adminEmail = adminEmail;
    if (sendBookingAlerts !== undefined) db.config.sendBookingAlerts = !!sendBookingAlerts;
    if (sendReviewAlerts !== undefined) db.config.sendReviewAlerts = !!sendReviewAlerts;

    saveDatabase(db);
    res.json(db.config);
  });

  // Email Audit Logs for Admin monitoring
  app.get("/api/email-logs", (req, res) => {
    res.json(db.emailLogs);
  });

  app.delete("/api/email-logs", (req, res) => {
    db.emailLogs = [];
    saveDatabase(db);
    res.json({ success: true });
  });

  // --- INTEGRATION ROUTE FOR VITE / PRODUCTION STATIC SERVING ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Autodoc Server] running on http://0.0.0.0:${PORT} under NODE_ENV=${process.env.NODE_ENV}`);
  });
}

startServer().catch(err => {
  console.error("Critical server bootstrap error:", err);
});
