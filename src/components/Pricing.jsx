import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const plans = [
    {
      name: 'новечок',
      monthlyPrice: 29,
      yearlyPrice: 290,
      features: [
        'до 3 человек в команде',
        'ежедневный бонус в виде 100 схем',
        'еженедельный бесплатный дроп',
        'прокачка до 40 уровня',
        'возможность посещать до 3 планет без затрат',
        'штрафы за поражения снижены на 50%'
      ],
      color: 'from-slate-500 to-slate-700',
      popular: false
    },
    {
      name: 'продвинутый',
      monthlyPrice: 79,
      yearlyPrice: 790,
      features: [
        'до 5 человек в команде',
        'ежедневный бонус в виде 250 схем',
        'до 2 еженедельных бесплатных дропов',
        'прокачка до 60 уровня',
        'возможность посещать до 6 планет без затрат',
        'штрафы за поражения снижены на 50%',
        '1 бесплатный герой на выбор',
        'бонус к добыче 10%'
      ],
      color: 'from-blue-600 to-cyan-600',
      popular: true
    },
    {
      name: 'мастер',
      monthlyPrice: 199,
      yearlyPrice: 1990,
      features: [
        'до 8 человек в команде',
        'ежедневный бонус в виде 500 схем',
        'до 3 еженедельных бесплатных дропов',
        'прокачка до 90 уровня',
        'возможность посещать до 9 планет без затрат',
        'штрафа за поражения нет',
        '3 бесплатных героя на выбор',
        'бонус к добыче 25%',
        'бесплатный пасс',
      ],
      color: 'from-cyan-600 to-blue-600',
      popular: false
    }
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const handleGetStartedClick = (planName) => {
    setSelectedPlan(planName);
    setShowForm(true);
    setFormData({ name: '', email: '' });
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedPlan(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Пожалуйста, заполните имя и email');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          plan_name: selectedPlan,
          is_yearly: isYearly
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(`Подписка \${selectedPlan} оформлена!`);
        handleCloseForm();
      } else {
        const errorMessage = result.detail || 'Ошибка при оформлении подписки';
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
      toast.error('Не удалось соединиться с сервером. Проверьте, запущен ли бэкенд.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-5xl font-bold text-zinc-900 mb-1">
            самые выгодные подписки)
            <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent"> Pricing</span>
          </h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto mb-12">
            Выберите идеальный тарифный план для себя. Все подписки включают в себя наши основные функции без каких-либо скрытых платежей.
          </p>

          <motion.div
            className="inline-flex items-center bg-slate-100 rounded-full p-1"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 \${
                !isYearly ? 'bg-white text-blue-700 shadow-sm' : 'text-zinc-600'
              }`}
            >
              Ежемесячный
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 relative \${
                isYearly ? 'bg-white text-blue-700 shadow-sm' : 'text-zinc-600'
              }`}
            >
              Годовой
              <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 \${
                plan.popular ? 'border-blue-200 scale-105' : 'border-slate-100 hover:border-slate-200'
              }`}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <div className="text-center mb-8">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br \${plan.color} flex items-center justify-center mx-auto mb-6`}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Zap className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-zinc-900 mb-2">{plan.name}</h3>

                <div className="mb-6">
                  <motion.div
                    className="text-5xl font-bold text-zinc-900"
                    key={isYearly ? 'год' : 'ежемесяц'}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    \${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </motion.div>
                  <div className="text-zinc-500">
                    в {isYearly ? 'год' : 'ежемесяц'}
                    {isYearly && (
                      <span className="block text-sm text-cyan-600 font-medium">
                        выгодна \${(plan.monthlyPrice * 12) - plan.yearlyPrice}
                      </span>
                    )}
                  </div>
                </div>

                <motion.button
                  className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-200 \${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-xl'
                      : 'bg-slate-100 text-zinc-900 hover:bg-slate-200'
                  }`}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleGetStartedClick(plan.name)}
                >
                  {plan.popular ? 'Start Free Trial' : 'Get Started'}
                </motion.button>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-zinc-900 mb-4">что включает в себя:</h4>
                {plan.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                  >
                    <Check className="w-5 h-5 text-cyan-500 mr-3 flex-shrink-0" />
                    <span className="text-zinc-600">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-zinc-600 mb-6">
            Все подписки включают 14-дневную бесплатную пробную версию. Кредитная карта не требуется.
          </p>
        </motion.div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300">
          <motion.div
            className="bg-white rounded-lg p-8 shadow-2xl w-full max-w-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-zinc-900">
                Заполнение информации для покупки подписки: {selectedPlan}
              </h2>
              <button onClick={handleCloseForm} className="text-zinc-400 hover:text-zinc-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-1">Имя</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Введите ваш email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="company" className="block text-sm font-medium text-zinc-700 mb-1">Фамилия / Компания (необязательно)</label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Название вашей компании"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-full font-semibold text-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-xl transition-all duration-200 flex justify-center items-center \${
                  isLoading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Обработка...
                  </>
                ) : (
                  'Отправить заявку'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Pricing;
