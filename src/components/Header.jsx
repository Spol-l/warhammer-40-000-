import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRegistrationFormVisible, setIsRegistrationFormVisible] = useState(false);
  const [isLoginFormVisible, setIsLoginFormVisible] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false); // Новое состояние: авторизован ли пользователь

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
    if (isLoginFormVisible) {
      setIsLoginFormVisible(false);
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const handleLoginClick = () => {
    setIsLoginFormVisible(!isLoginFormVisible);
    if (isRegistrationFormFormVisible) {
      setIsRegistrationFormVisible(false);
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const closeAllForms = () => {
    setIsRegistrationFormVisible(false);
    setIsLoginFormVisible(false);
  };

  // Обработчик успешной регистрации или входа
  const handleLoginSuccess = () => {
    setIsUserLoggedIn(true);
    closeAllForms(); 
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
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
            <h1 className="text-2xl font-bold text-blue-7000 font-mono">warhammer 40000 </h1>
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
            <div className="flex items-center space-x-3">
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
                <motion.div
                  className="text-lg font-semibold text-zinc-700"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Мой профиль
                </motion.div>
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
                  className="block px-4 py-2 text-sm font-medium text-zinc-900 hover:text-blue-700 hover:bg-slate-100 rounded-lg transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 mt-4">
                {!isUserLoggedIn ? ( // Кнопки в мобильном меню, если пользователь не вошел
                  <>
                    <button
                      className="w-full bg-zinc-200 text-zinc-800 px-6 py-2 rounded-full font-medium hover:bg-zinc-300 transition-all duration-200"
                      onClick={handleLoginClick}
                    >
                      Войти
                    </button>
                    <button
                      className="w-full bg-blue-700 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-800 transition-all duration-200"
                      onClick={handleStartClick}
                    >
                      {isRegistrationFormVisible ? 'Закрыть' : 'Начать'}
                    </button>
                  </>
                ) : ( 
                  <div className="text-lg font-semibold text-zinc-700 text-center py-2">
                    Мой профиль
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

   
      <AnimatePresence>
        {isRegistrationFormVisible && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="bg-white p-8 rounded-xl shadow-xl max-w-sm w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-zinc-800">Регистрация</h2>
                <button onClick={closeAllForms} aria-label="Close registration form">
                  <X size={24} className="text-zinc-500 hover:text-zinc-700 transition-colors" />
                </button>
              </div>
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault(); 

                console.log("Регистрация...");
                handleLoginSuccess(); 
              }}>
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-zinc-700">Имя</label>
                  <input
                    type="text"
                    id="reg-name"
                    className="mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Введите ваше имя"
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-zinc-700">Email</label>
                  <input
                    type="email"
                    id="reg-email"
                    className="mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="example@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="reg-password" className="block text-sm font-medium text-zinc-700">Пароль</label>
                  <input
                    type="password"
                    id="reg-password"
                    className="mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Введите ваш пароль"
                    required
                    minLength="8" 
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  Зарегистрироваться
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLoginFormVisible && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="bg-white p-8 rounded-xl shadow-xl max-w-sm w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-zinc-800">Вход</h2>
                <button onClick={closeAllForms} aria-label="Close login form">
                  <X size={24} className="text-zinc-500 hover:text-zinc-700 transition-colors" />
                </button>
              </div>
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();

                console.log("Вход...");
                handleLoginSuccess();
              }}>
                <div>
                  <label htmlFor="login-email" className="block text-sm font-medium text-zinc-700">Email</label>
                  <input
                    type="email"
                    id="login-email"
                    className="mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="example@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="login-password" className="block text-sm font-medium text-zinc-700">Пароль</label>
                  <input
                    type="password"
                    id="login-password"
                    className="mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Введите ваш пароль"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  Войти
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
