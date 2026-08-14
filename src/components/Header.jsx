import React, { useState, useEffect } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RegistrationForm from './reg'; // Импорт нового компонента

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Состояние видимости форм
  const [isRegistrationFormVisible, setIsRegistrationFormVisible] = useState(false);
  const [isLoginFormVisible, setIsLoginFormVisible] = useState(false);
  
  // Состояние авторизации
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  
  // Данные форм (можно вынести в отдельный контекст или стейт-менеджер в будущем)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleLogout = () => {
    setIsUserLoggedIn(false);
    setUserName('');
    setFormData({ name: '', email: '', password: '' });
    console.log('Пользователь вышел из системы');
  };

  // Обработчик успеха регистрации (вызывается из reg.jsx)
  const handleRegistrationSuccess = (name) => {
    setIsUserLoggedIn(true);
    setUserName(name);
    setIsRegistrationFormVisible(false);
    setFormData({ name: '', email: '', password: '' });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log('Попытка входа:', formData.email, formData.password);

    setTimeout(() => {
      setIsUserLoggedIn(true);
      setUserName(formData.name || 'Пользователь');
      setIsLoginFormVisible(false);
      setFormData({ name: '', email: '', password: '' });
    }, 500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'события', href: '#features' },
    { label: 'новости', href: '#portfolio' },
    { label: 'подписка', href: '#pricing' },
    { label: 'отзывы', href: '#testimonials' },
    { label: 'контакты', href: '#contact' }
  ];

  const handleStartClick = () => {
    setIsRegistrationFormVisible(!isRegistrationFormVisible);
    if (isLoginFormVisible) setIsLoginFormVisible(false);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    setIsLoginFormVisible(!isLoginFormVisible);
    if (isRegistrationFormVisible) setIsRegistrationFormVisible(false);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  const closeAllForms = () => {
    setIsRegistrationFormVisible(false);
    setIsLoginFormVisible(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <h1 className="text-2xl font-bold text-blue-700 font-mono">warhammer 40000</h1>
          </motion.div>

          <nav className="hidden md:block">
            <div className="flex items-center space-x-1 bg-slate-100/80 backdrop-blur-sm rounded-full px-2 py-2">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-zinc-900 hover:text-blue-700 rounded-full transition-all duration-200 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-white rounded-full opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                  <span className="relative z-10">{item.label}</span>
                </motion.a>
              ))}
            </div>
          </nav>

          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {!isUserLoggedIn ? (
                <>
                  <motion.button
                    className="bg-zinc-200 text-zinc-800 px-6 py-2 rounded-full font-medium hover:bg-zinc-300 transition-all duration-200 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLoginClick}
                  >
                    Войти
                  </motion.button>
                  <motion.button
                    className="bg-blue-700 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartClick}
                  >
                    {isRegistrationFormVisible ? 'Закрыть' : 'Начать'}
                  </motion.button>
                </>
              ) : (
                <div className="flex items-center gap-3 bg-zinc-100 rounded-full px-4 py-2">
                  <span className="text-zinc-800 font-medium text-sm tracking-wide">
                    {userName || 'Пользователь'}
                  </span>
                  <motion.button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full font-medium text-sm hover:bg-red-700 transition-all duration-200 shadow-md hover:shadow-xl"
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    title="Выйти из аккаунта"
                  >
                    <LogOut size={18} />
                    Выйти
                  </motion.button>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zinc-900 hover:text-blue-700 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-sm font-medium text-zinc-700 rounded-md hover:bg-zinc-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                {!isUserLoggedIn ? (
                  <>
                    <button
                      className="w-full bg-zinc-200 text-zinc-800 py-2 rounded-md font-medium hover:bg-zinc-300 transition-colors duration-200"
                      onClick={() => {
                        handleLoginClick();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Войти
                    </button>
                    <button
                      className="w-full bg-blue-700 text-white py-2 rounded-md font-medium hover:bg-blue-800 transition-colors duration-200"
                      onClick={() => {
                        handleStartClick();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {isRegistrationFormVisible ? 'Закрыть регистрацию' : 'Зарегистрироваться'}
                    </button>
                  </>
                ) : (
                  <div className="w-full bg-zinc-50 p-3 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium text-zinc-800 mb-3">
                      Привет, {userName || 'Пользователь'}
                    </p>
                    <button
                      onClick={handleLogout}
                      className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 rounded-md"
                    >
                      <span>Выйти из аккаунта</span>
                      <LogOut size={18} className="text-red-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Рендер формы регистрации из отдельного файла */}
      <RegistrationForm 
        isVisible={isRegistrationFormVisible} 
        onClose={() => setIsRegistrationFormVisible(false)}
        onRegisterSuccess={handleRegistrationSuccess}
      />

      {/* Форма входа (можно тоже вынести в LoginForm.jsx в будущем) */}
      {isLoginFormVisible && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
            <h2 className="text-2xl font-bold mb-4">Вход</h2>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                name="name"
                placeholder="Имя пользователя (для демонстрации)"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Пароль"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={closeAllForms}
                  className="px-5 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 shadow-lg"
                >
                  Войти
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Header;
