import React, { useState } from 'react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { ExternalLink, Filter } from 'lucide-react';

    const Portfolio = () => {
      const [activeFilter, setActiveFilter] = useState('All');
      const [selectedProject, setSelectedProject] = useState(null);

      const filters = ['All', 'house', 'The minister', 'Ultramarines', 'The spirit of the machine'];

      const projects = [
        {
          id: 1,
          title: 'A-уровень угрозы',
          category: 'house',
          description: 'Враги грозны. Первое выведение из строя наносит смертельную рану. Медикаментозные стимуляторы менее эффективны.',
          image: 'https://i.ytimg.com/vi/tI2uTL8TRYE/maxresdefault.jpg',
          results: '1'
         
        },
        {
          id: 2,
          title: 'слуга императора',
          category: 'The minister',
          description: 'Это личная гвардия Императора, его телохранители. Они — единственные живые существа в галактике, кому дозволено созерцать Императора, восседающего на Золотом Троне.',
          image: 'https://cdn.shazoo.ru/c1400x625/762305_REgCYYN_steam.jpg',
          results: '2'
          
        },
        {
          id: 3,
          title: 's-уровень опасности',
          category: 'house',
          description: 'Враги смертельно опасны. Первое выведение из строя наносит смертельную рану. Время возрождения увеличено. Медикаментозные стимуляторы почти неэффективны.',
          image: 'https://cdnstatic.rg.ru/uploads/images/2024/07/05/ss_ee88e4cc463b7b25b0ec03930a9e58e5fba2afdf_a01.jpg',
          results: '3'
        
        },
        {
          id: 4,
          title: 'Ультрамаринов ',
          category: 'Ultramarines',
          description: 'Контроль над Ультрамаром. Ультрамарины управляют полуавтономным административным регионом — Ультрамаром, который включает около пятисот миров. ',
          image: 'https://avatars.mds.yandex.net/i?id=c1113947c5b829d2983587c247a0e94d_l-6556603-images-thumbs&n=13',
          results: '4'
         
        },
        {
          id: 5,
          title: 'The spirit of the machine',
          category: 'The spirit of the machine',
          description: 'Техножрецы верят, что в каждой машине живёт особый дух — своего рода «душа», дарованная Омниссией.',
          image: 'https://img2.joyreactor.cc/pics/post/Warhammer-40000-%D1%84%D1%8D%D0%BD%D0%B4%D0%BE%D0%BC%D1%8B-Adeptus-Custodes-8063228.jpeg',
          results: '5'
        },
        {
          id: 6,
          title: 'The spirit of the machine',
          category: 'The spirit of the machine',
          description: 'Техножрецы верят, что в каждой машине живёт особый дух — своего рода «душа», дарованная Омниссией.',
          image: 'https://i.ytimg.com/vi/H-p4lVsYUrQ/maxresdefault.jpg',
          results: '6',
          
        }
      ];

      const filteredProjects = activeFilter === 'All' 
        ? projects 
        : projects.filter(project => project.category === activeFilter);

      return (
        <section id="portfolio" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
                популярные новости
                <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">Новости</span>
              </h2>
              <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
                Новости со всех уголков вселеной
              </p>
            </motion.div>

            {/* Filter Buttons */}
            <motion.div
              className="flex flex-wrap justify-center gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {filters.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-blue-700 text-white shadow-lg'
                      : 'bg-white text-zinc-600 hover:bg-slate-100 hover:text-blue-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Filter className="w-4 h-4 inline mr-2" />
                  {filter}
                </motion.button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              layout
            >
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -8 }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        width="600"
                        height="400"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center text-white">
                            <ExternalLink className="w-5 h-5 mr-2" />
                            <span className="font-medium">View Details</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="text-zinc-600 mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                         
                          <span
                            
                            className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded"
                          >
                            
                          </span>
                        
                      </div>

                      <div className="text-sm font-semibold text-cyan-600">
                        {project.results}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Project Modal */}
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                >
                  <motion.div
                    className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-64 object-cover"
                      loading="lazy"
                      decoding="async"
                      width="600"
                      height="400"
                    />
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-zinc-900 mb-4">
                        {selectedProject.title}
                      </h3>
                      <p className="text-zinc-600 mb-6">
                        {selectedProject.description}
                      </p>
                      <div className="mb-6">
                        <h4 className="font-semibold text-zinc-900 mb-2"></h4>
                        <p className="text-cyan-600 font-medium">{selectedProject.results}</p>
                      </div>
                      <div className="mb-6">
                        <h4 className="font-semibold text-zinc-900 mb-2"></h4>
                        <div className="flex flex-wrap gap-2">
                           
                            <span
                              
                              className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full"
                            >
                             
                            </span>
                          
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="w-full bg-blue-700 text-white py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors duration-200"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      );
    };

    export default Portfolio;