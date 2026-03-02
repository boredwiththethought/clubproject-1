import { Outlet, Link, useLocation } from "react-router";
import { Button } from "./ui/button";
import { Menu, X, User, Calendar, BarChart3 } from "lucide-react";
import { useState } from "react";

export function MainLayout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDashboard = location.pathname.includes('/client') || 
                      location.pathname.includes('/trainer') || 
                      location.pathname.includes('/admin');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FC</span>
              </div>
              <span className="font-semibold text-lg">Fitness Club</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition">
                Главная
              </Link>
              <Link to="/booking" className="text-gray-700 hover:text-blue-600 transition">
                Запись
              </Link>
              <div className="flex items-center gap-3 ml-4">
                <Button asChild variant="outline" size="sm">
                  <Link to="/client">
                    <User className="w-4 h-4 mr-2" />
                    Войти
                  </Link>
                </Button>
              </div>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="px-4 py-4 space-y-3">
              <Link
                to="/"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Главная
              </Link>
              <Link
                to="/booking"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Запись
              </Link>
              <Link
                to="/client"
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Личный кабинет
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={isDashboard ? "" : "pb-20"}>
        <Outlet />
      </main>

      {/* Footer */}
      {!isDashboard && (
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">FC</span>
                  </div>
                  <span className="font-semibold text-lg">Fitness Club</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Современный фитнес-клуб с профессиональными тренерами и удобной системой онлайн-записи
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Контакты</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>г. Москва, ул. Примерная, 1</p>
                  <p>+7 (999) 123-45-67</p>
                  <p>info@fitnessclub.ru</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Режим работы</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Пн-Пт: 06:00 - 23:00</p>
                  <p>Сб-Вс: 08:00 - 22:00</p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
              © 2026 Fitness Club. Все права защищены.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
