import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Utensils, Clock, MapPin, Phone, Star, ArrowRight, ChefHat, Heart } from 'lucide-react'

export default function Services() {
  const cardapioItems = [
    {
      id: 'spaghetti',
      name: 'Spaghetti Brasilero',
      category: 'Pastas',
      description: 'Spaghetti al dente preparado com temperos tradicionais brasileiros, molho especial da casa e ingredientes frescos selecionados.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/spaguetti',
      price: 'Consulte',
      featured: true,
      prepTime: '15-20 min'
    },
    {
      id: 'nhoque',
      name: 'Nhoque da Casa',
      category: 'Pastas',
      description: 'Nhoque artesanal feito na casa com batatas frescas, acompanhado de molho especial e temperos únicos brasileiros.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/nhoque',
      price: 'Consulte',
      featured: true,
      prepTime: '18-25 min'
    }
  ]

  const services = [
    {
      icon: Utensils,
      title: "Cardápio Completo",
      description: "Variedade de pratos brasileiros com especialidade em pastas únicas",
      link: "/cardapio"
    },
    {
      icon: Clock,
      title: "Delivery Rápido",
      description: "Entrega rápida e segura direto na sua casa",
      link: "tel:5544991040774"
    },
    {
      icon: MapPin,
      title: "Localização Privilegiada",
      description: "Fácil acesso no Padre Lebret 801, ambiente aconchegante",
      link: "#contact"
    },
    {
      icon: Phone,
      title: "Reservas",
      description: "Reserve sua mesa com antecedência pelo telefone",
      link: "tel:5544991040774"
    }
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-br from-gray-50 via-white to-orange-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full px-6 py-3 mb-6"
          >
            <ChefHat className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-semibold">Nossos Serviços</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-6">
            Especialidades da
            <span className="text-gradient bg-gradient-to-r from-primary-600 via-accent-500 to-primary-700 bg-clip-text text-transparent"> Casa</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubra nossa seleção especial de pratos brasileiros únicos, preparados com amor e tradição familiar
          </p>
        </motion.div>

        {/* Featured Dishes */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold font-serif text-gray-900 mb-12 text-center"
          >
            Pratos em Destaque
          </motion.h3>

          <div className="grid lg:grid-cols-2 gap-12">
            {cardapioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                  {/* Image */}
                  <div className="relative overflow-hidden h-64">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`
                        e.target.alt = "Prato não disponível"
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    
                    {/* Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      viewport={{ once: true }}
                      className="absolute top-4 left-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold"
                    >
                      ⭐ Destaque
                    </motion.div>

                    {/* Prep Time */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{item.prepTime}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {item.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold font-serif text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                      {item.name}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl font-bold text-primary-600">
                          {item.price}
                        </span>
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Heart className="h-4 w-4" />
                          <span>Favorito dos clientes</span>
                        </div>
                      </div>

                      <Link to={`/prato/${item.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05, x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          className="group/btn flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
                        >
                          <span>Ver Detalhes</span>
                          <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-primary-500 to-accent-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300"
                >
                  <IconComponent className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                {service.link.startsWith('http') || service.link.startsWith('tel:') ? (
                  <motion.a
                    href={service.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                  >
                    <span>Acessar</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                ) : service.link.startsWith('#') ? (
                  <motion.button
                    onClick={() => {
                      const element = document.querySelector(service.link)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                  >
                    <span>Ver Mais</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                ) : (
                  <Link to={service.link}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                    >
                      <span>Ver Cardápio</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </Link>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center p-12 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-3xl text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Experimente Nossos Pratos Especiais
            </h3>
            <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
              Cada prato é uma obra de arte culinária, preparado com ingredientes selecionados e muito amor
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/cardapio">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Ver Cardápio Completo
                </motion.button>
              </Link>
              <motion.a
                href="tel:5544991040774"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition-all duration-300"
              >
                📞 Fazer Pedido
              </motion.a>
            </div>
          </div>

          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
              backgroundSize: '60px 60px'
            }} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}