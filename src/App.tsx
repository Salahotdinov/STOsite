import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServiceCatalog from "./components/ServiceCatalog";
import BookingForm from "./components/BookingForm";
import Portfolio from "./components/Portfolio";
import ReviewBlock from "./components/ReviewBlock";
import ContactMap from "./components/ContactMap";
import AdminDashboard from "./components/AdminDashboard";
import { Service, Booking, Review, SystemConfig, EmailLog, PortfolioItem } from "./types";
import { Wrench, Phone, MapPin, Clock } from "lucide-react";
import { dbService } from "./lib/dbService";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("services");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  // Data fetching state
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [config, setConfig] = useState<SystemConfig>({
    adminEmail: "damir030713@gmail.com",
    sendBookingAlerts: true,
    sendReviewAlerts: true
  });
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initial database fetch using unified dbService
  const fetchData = async () => {
    try {
      const [fetchedServices, fetchedReviews, fetchedPortfolio, fetchedConfig, fetchedBookings, fetchedEmailLogs] = await Promise.all([
        dbService.getServices(),
        dbService.getReviews(isAdmin), // Pass isAdmin to get unmoderated reviews too
        dbService.getPortfolio(),
        dbService.getConfig(),
        dbService.getBookings(),
        dbService.getEmailLogs()
      ]);

      setServices(fetchedServices);
      setReviews(fetchedReviews);
      setPortfolio(fetchedPortfolio);
      setConfig(fetchedConfig);
      setBookings(fetchedBookings);
      setEmailLogs(fetchedEmailLogs);
    } catch (e) {
      console.error("Error loading server dataset:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isAdmin]);

  // Handle active Booking select service
  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveTab("booking");
  };

  // Admin Bookings Action
  const handleUpdateBooking = async (id: string, updates: Partial<Booking>) => {
    try {
      const success = await dbService.updateBooking(id, updates);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Delete booking
  const handleDeleteBooking = async (id: string) => {
    try {
      const success = await dbService.deleteBooking(id);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Review approval action - moderate review
  const handleUpdateReviewApproval = async (id: string, approved: boolean) => {
    try {
      const success = await dbService.updateReviewApproval(id, approved);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Submit new review from client frontend Form
  const handleSubmitReview = async (review: Omit<Review, "id" | "approved" | "createdAt">) => {
    try {
      await dbService.addReview(review);
      fetchData();
      return true;
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Delete review
  const handleDeleteReview = async (id: string) => {
    try {
      const success = await dbService.deleteReview(id);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Update Global Notifications Config and email
  const handleUpdateConfig = async (newConfig: SystemConfig) => {
    try {
      const success = await dbService.updateConfig(newConfig);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Create service item
  const handleAddService = async (service: Omit<Service, "id">) => {
    try {
      await dbService.addService(service);
      fetchData();
      return true;
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Update service item
  const handleUpdateService = async (id: string, service: Partial<Service>) => {
    try {
      const success = await dbService.updateService(id, service);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Delete service item
  const handleDeleteService = async (id: string) => {
    try {
      const success = await dbService.deleteService(id);
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  // Clear simulated email logs
  const handleClearEmailLogs = async () => {
    try {
      const success = await dbService.clearEmailLogs();
      if (success) {
        fetchData();
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };


  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans antialiased text-slate-800">
      
      {/* Universal header block with nested tabs & actions */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
      />

      {/* Hero display show strictly for client overview */}
      {activeTab === "services" && (
        <Hero
          onBookClick={() => setActiveTab("booking")}
          onExploreServices={() => setActiveTab("services")}
        />
      )}

      {/* Primary Section Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-mono text-slate-400">Синхронизация с сервером СТО...</p>
          </div>
        ) : (
          <div className="animate-fade-in">
            {activeTab === "services" && (
              <ServiceCatalog services={services} onBookService={handleBookService} />
            )}

            {activeTab === "booking" && (
              <BookingForm
                services={services}
                selectedServiceId={selectedServiceId}
                onBookingSuccess={() => {
                  setSelectedServiceId("");
                  setActiveTab("services");
                  fetchData();
                }}
              />
            )}

            {activeTab === "portfolio" && (
              <Portfolio items={portfolio} />
            )}

            {activeTab === "reviews" && (
              <ReviewBlock reviews={reviews} onSubmitReview={handleSubmitReview} />
            )}

            {activeTab === "contacts" && (
              <ContactMap />
            )}

            {activeTab === "admin" && (
              <AdminDashboard
                services={services}
                bookings={bookings}
                reviews={reviews}
                config={config}
                emailLogs={emailLogs}
                onRefreshData={fetchData}
                onUpdateBooking={handleUpdateBooking}
                onDeleteBooking={handleDeleteBooking}
                onUpdateReviewApproval={handleUpdateReviewApproval}
                onDeleteReview={handleDeleteReview}
                onUpdateConfig={handleUpdateConfig}
                onAddService={handleAddService}
                onUpdateService={handleUpdateService}
                onDeleteService={handleDeleteService}
                onClearEmailLogs={handleClearEmailLogs}
              />
            )}
          </div>
        )}
      </main>

      {/* Universal professional footer */}
      <footer className="bg-[#0b0f19] text-gray-400 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo and info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
                <Wrench size={16} />
              </div>
              <h4 className="text-white font-bold leading-tight">
                СТО <span className="text-amber-500">АвтоДок</span>
              </h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Профессиональный регламентный ремонт и восстановление легкового автотранспорта с гарантией безупречного качества и прозрачности.
            </p>
          </div>

          {/* Links column */}
          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Быстрые разделы</h5>
            <div className="flex flex-col space-y-2 text-xs">
              <button onClick={() => setActiveTab("services")} className="hover:text-amber-400 text-left transition-colors">Цены и каталог</button>
              <button onClick={() => setActiveTab("booking")} className="hover:text-amber-400 text-left transition-colors">Онлайн-запись 24/7</button>
              <button onClick={() => setActiveTab("portfolio")} className="hover:text-amber-400 text-left transition-colors">Примеры до/после</button>
            </div>
          </div>

          {/* Location details */}
          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Адрес и Режим</h5>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-1.5 leading-snug">
                <MapPin size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span>г. Москва, ул. Космонавтов, д. 18, стр. 2</span>
              </p>
              <p className="flex items-start gap-1.5">
                <Clock size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Ежедневно с 09:00 до 21:00</span>
              </p>
            </div>
          </div>

          {/* Tech contacts */}
          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Приемная АвтоДок</h5>
            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-1.5">
                <Phone size={14} className="text-amber-500" />
                <span className="text-white font-bold">+7 (495) 123-45-67</span>
              </p>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Потребовалась срочная консультация дежурного механика? Звоните круглосуточно.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom footer credit rights */}
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xxs font-mono">
          <p>© 2026 СТО «АвтоДок». Все права защищены законом.</p>
          <div className="flex gap-4">
            <button
              onClick={() => {
                setIsAdmin(true);
                setActiveTab("admin");
              }}
              className="text-gray-500 hover:text-amber-500 font-bold transition-all"
            >
              [ Управление СТО ]
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
