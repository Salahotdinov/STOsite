# Настройка базы данных Supabase для СТО «АвтоДок»

При переносе проекта на **Vercel** и использовании **Supabase** в качестве основной базы данных, вам необходимо настроить таблицы. Ниже представлены готовые SQL-скрипты, которые нужно запустить в разделе **SQL Editor** в вашей панели управления Supabase.

---

## 1. SQL Скрипт создания таблиц и начальных данных

Скопируйте следующий код полностью и запустите его в **SQL Editor** вашего проекта Supabase:

```sql
-- 1. Таблица услуг (services)
CREATE TABLE services (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    duration TEXT NOT NULL,
    description TEXT,
    popular BOOLEAN DEFAULT false
);

-- Включаем публичный доступ (RLS) для чтения услуг всем пользователям, а изменения - только аутентифицированным
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read for services" ON services FOR SELECT USING (true);
CREATE POLICY "Allow auth all for services" ON services FOR ALL TO authenticated USING (true);

-- 2. Таблица портфолио до/после (portfolio)
CREATE TABLE portfolio (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    "imageBefore" TEXT NOT NULL,
    "imageAfter" TEXT NOT NULL,
    "serviceCost" REAL,
    duration TEXT
);

ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read for portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Allow auth all for portfolio" ON portfolio FOR ALL TO authenticated USING (true);

-- 3. Таблица отзывов (reviews)
CREATE TABLE reviews (
    id TEXT PRIMARY KEY,
    author TEXT NOT NULL,
    "carModel" TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    approved BOOLEAN DEFAULT false,
    "createdAt" TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read approved reviews" ON reviews FOR SELECT USING (approved = true OR auth.role() = 'authenticated');
CREATE POLICY "Allow public insert reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow auth manage reviews" ON reviews FOR ALL TO authenticated USING (true);

-- 4. Таблица заявок на ремонт (bookings)
CREATE TABLE bookings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    "carModel" TEXT NOT NULL,
    "serviceId" TEXT REFERENCES services(id) ON DELETE SET NULL,
    date TEXT NOT NULL,
    "timeSlot" TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    "adminComment" TEXT DEFAULT '',
    "createdAt" TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
-- Администраторы могут просматривать и редактировать, гости могут только создавать новые заявки
CREATE POLICY "Allow booking creation for guests" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow auth manage bookings" ON bookings FOR ALL TO authenticated USING (true);

-- 5. Таблица настроек уведомлений (system_config)
CREATE TABLE system_config (
    id TEXT PRIMARY KEY DEFAULT 'default',
    "adminEmail" TEXT NOT NULL,
    "sendBookingAlerts" BOOLEAN DEFAULT true,
    "sendReviewAlerts" BOOLEAN DEFAULT true,
    CONSTRAINT single_row CHECK (id = 'default')
);

ALTER TABLE system_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow reading config for system" ON system_config FOR SELECT USING (true);
CREATE POLICY "Allow auth modify config" ON system_config FOR ALL TO authenticated USING (true);

-- 6. Журнал смоделированных email писем (email_logs)
CREATE TABLE email_logs (
    id TEXT PRIMARY KEY,
    recipient TEXT NOT NULL,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    "sentAt" TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow guests to write email logs on action" ON email_logs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow auth manage email logs" ON email_logs FOR ALL TO authenticated USING (true);

---
--- НАЧАЛЬНЫЕ ДАННЫЕ (SEED DATA)
---

-- Заполнение услуг
INSERT INTO services (id, name, category, price, duration, description, popular) VALUES
('s1', 'Замена моторного масла и фильтра', 'ТО и фильтры', 1500, '1 ч', 'Полная замена моторного масла класса премиум, масляного фильтра и уплотнительной медной шайбы сливной пробки. Проверка уровней технических жидкостей в подарок.', true),
('s2', 'Компьютерная диагностика ЭБУ', 'Электрика', 1200, '45 мин', 'Сканирование кодов неисправностей всех электронных систем автомобиля (двигатель, АКПП, ABS, SRS и др.) профессиональным мультимарочным сканером, расшифровка ошибок и сброс сервисного интервала.', true),
('s3', 'Регулировка сход-развала 3D', 'Ходовая', 2500, '1 ч', 'Проверка и высокоточная регулировка углов установки колес передней и задней осей на современном 3D-стенде с оптическими мишенями. Улучшает управляемость и уменьшает износ шин.', true),
('s4', 'Замена передних тормозных колодок', 'Тормозная', 1800, '1 ч', 'Снятие старых колодок, очистка скоб суппорта, нанесение противоскрипной смазки на торцы новых колодок, смазка направляющих суппорта специальным термостойким составом. Оценка износа тормозных дисков.', true),
('s5', 'Ремонт подвески (замена рычага)', 'Ходовая', 2200, '1.5 ч', 'Профессиональный демонтаж изношенного рычага подвески, запрессовка новых сайлентблоков или установка рычага в сборе. Рекомендуется обязательный последующий сход-развал.', false),
('s6', 'Чистка дроссельной заслонки', 'Двигатель', 1500, '1 ч', 'Снятие дроссельного узла, очистка от нагара и масляных отложений специализированными составами, последующая компьютерная адаптация (обучение) заслонки.', false),
('s7', 'Аппаратная заправка автокондиционера', 'Кондиционер', 2000, '1 ч', 'Откачка старого хладагента, вакуумирование системы для удаления влаги, проверка на герметичность, заправка точного объема фреона R134a и свежего синтетического масла с УФ-красителем.', true),
('s8', 'Замена свечей зажигания (4 шт.)', 'Двигатель', 1200, '40 мин', 'Демонтаж катушек зажигания, аккуратный выкручивание старых свечей, контроль состояния свечных колодцев, установка новых качественных свечей с соответствующим моментом затяжки.', false);

-- Заполнение галереи портфолио
INSERT INTO portfolio (id, title, description, category, "imageBefore", "imageAfter", "serviceCost", duration) VALUES
('p1', 'Профессиональная полировка фар', 'Устранили глубокую мутность, желтизну и царапины на передних фарах автомобиля Kia Rio. Вернули заводскую прозрачность фар, что увеличило яркость головного света на 45%. Дополнительно покрыли фары защитным полиуретановым лаком.', 'Детейлинг', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop', 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=600&auto=format&fit=crop', 3500, '2.5 ч'),
('p2', 'Капитальная очистка подкапотного пространства', 'Комплексная очистка двигателя автомобиля Audi Q5 от масляных отложений, грязи и налетов солей. Использовали диэлектрический гель для защиты электропроводки и деликатный пар под давлением. Весь пластик обработан консервантом с гидрофобным эффектом.', 'Двигатель', 'https://images.unsplash.com/photo-1617469167446-80e3ae1a3bdc?q=80&w=600&auto=format&fit=crop', 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=600&auto=format&fit=crop', 6000, '4 ч'),
('p3', 'Замена тормозных дисков и суппортов', 'Приехал BMW X5 со свистом при торможении и биением руля. Были заменены передние изношенные перфорированные диски на вентилируемые Brembo, проведена полная переборка суппортов, окраска в спортивный красный цвет и прокачка тормозной системы.', 'Тормозная', 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=600&auto=format&fit=crop', 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop', 14500, '3.5 ч');

-- Инициализация системной конфигурации
INSERT INTO system_config (id, "adminEmail", "sendBookingAlerts", "sendReviewAlerts") VALUES
('default', 'damir030713@gmail.com', true, true);
```

## 2. Переменные окружения на Vercel

После создания таблиц, перейдите в настройки вашего проекта на **Vercel.com** (**Dashboard -> Settings -> Environment Variables**) и добавьте две переменные окружения:

| Название переменной | Значение | Описание |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | `https://xxxx.supabase.co` | Ссылка на ваш проект Supabase (Project API -> URL) |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1Ni...` | Публичный анонимный API-ключ (Project API -> anon key) |

## 3. Автоматический Fallback режим

Если переменные еще не заданы или вы просматриваете проект локально offline, наше приложение **автоматически переключается в режим автономной работы (LocalStorage)**. Весь функционал (добавление услуг, создание заявок, модерация отзывов) останется на 100% рабочим, используя симулированное локальное хранилище браузера. Как только вы добавите переменные окружения, сайт мгновенно начнет использовать вашу подключенную живую базу данных Supabase!
