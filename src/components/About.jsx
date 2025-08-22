import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, Award, ChefHat, Utensils, Star } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: ChefHat,
      title: "Receitas Tradicionais",
      description: "Pratos preparados com receitas autênticas brasileiras, passadas de geração em geração."
    },
    {
      icon: Heart,
      title: "Ingredientes Frescos",
      description: "Selecionamos os melhores ingredientes frescos para garantir qualidade e sabor únicos."
    },
    {
      icon: Users,
      title: "Ambiente Familiar",
      description: "Um espaço aconchegante onde você se sente em casa, perfeito para momentos especiais."
    },
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Comprometidos com a excelência em cada prato servido, sempre superando expectativas."
    }
  ]

  const stats = [
    { number: "15+", label: "Anos de Tradição" },
    { number: "1000+", label: "Clientes Satisfeitos" },
    { number: "50+", label: "Pratos Especiais" },
    { number: "5★", label: "Avaliação Média" }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-white via-orange-50 to-green-50">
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
            <Utensils className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-semibold">Nossa História</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-6">
            Tradição e Sabor em
            <span className="text-gradient bg-gradient-to-r from-primary-600 via-accent-500 to-primary-700 bg-clip-text text-transparent"> Cada Prato</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No Restaurante Abraão, celebramos a rica tradição culinária brasileira através de pratos únicos que despertam todos os sentidos. Nossa paixão pela gastronomia se reflete em cada detalhe.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Interior do Restaurante Abraão"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/50 to-transparent"></div>
              
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-full">
                    <Star className="h-6 w-6 text-white fill-current" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Nota 5.0</p>
                    <p className="text-sm text-gray-600">+1000 avaliações</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full opacity-20 blur-xl"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 2 }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-400 rounded-full opacity-20 blur-xl"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold font-serif text-gray-900 mb-4">
                Uma Experiência Gastronômica Única
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Fundado com o objetivo de trazer os autênticos sabores brasileiros para sua mesa, 
                o Restaurante Abraão combina tradição familiar com técnicas culinárias modernas. 
                Especializamo-nos em pastas com temperos únicos que despertam memórias afetivas.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nosso cardápio é uma celebração da diversidade culinária brasileira, 
                onde cada prato conta uma história e cada sabor desperta uma emoção. 
                Venha descobrir por que somos referência em comida brasileira autêntica.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center p-4 bg-gradient-to-br from-white to-orange-50 rounded-xl border border-orange-100 hover:shadow-lg transition-all duration-300"
                >
                  <p className="text-2xl font-bold text-primary-600">{stat.number}</p>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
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
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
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
          className="text-center mt-16 p-12 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-3xl text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Pronto para uma Experiência Inesquecível?
            </h3>
            <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
              Venha descobrir os sabores únicos que fazem do Abraão um dos melhores restaurantes de comida brasileira da região.
            </p>
            <motion.a
              href="tel:5544991040774"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>📞 Reserve Sua Mesa</span>
            </motion.a>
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