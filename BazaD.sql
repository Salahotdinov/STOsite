-- 1. КАТЕГОРИИ И УСЛУГИ
CREATE TABLE services (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price INT NOT NULL CHECK (price >= 0),
    duration VARCHAR(50) NOT NULL,
    description TEXT,
    popular BOOLEAN DEFAULT FALSE
);

-- 2. ОНЛАЙН-ЗАПИСЬ (БРОНИРОВАНИЕ)
CREATE TABLE bookings (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) DEFAULT '',
    car_model VARCHAR(150) NOT NULL,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE SET NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    admin_comment TEXT DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indices для быстрого поиска по датам и статусам (важно для админки)
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(status);

-- 3. ОТЗЫВЫ (С МОДЕРАЦИЕЙ)
CREATE TABLE reviews (
    id VARCHAR(50) PRIMARY KEY,
    author VARCHAR(100) NOT NULL,
    car_model VARCHAR(150) NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT NOT NULL,
    approved BOOLEAN DEFAULT FALSE, -- По умолчанию требует модерации
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_approved ON reviews(approved);

-- 4. ПОРТФОЛИО (РАБОТЫ ДО/ПОСЛЕ)
CREATE TABLE portfolio (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_before VARCHAR(255) NOT NULL, -- Ссылка на фото ДО
    image_after VARCHAR(255) NOT NULL,  -- Ссылка на фото ПОСЛЕ
    service_cost INT CHECK (service_cost >= 0),
    duration VARCHAR(50)
);

-- 5. СИСТЕМНЫЕ НАСТРОЙКИ И ЛОГИ
CREATE TABLE system_config (
    id SERIAL PRIMARY KEY,
    admin_email VARCHAR(100) NOT NULL,
    send_booking_alerts BOOLEAN DEFAULT TRUE,
    send_review_alerts BOOLEAN DEFAULT TRUE
);

CREATE TABLE email_logs (
    id VARCHAR(50) PRIMARY KEY,
    recipient VARCHAR(100) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);