import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Star, Filter, Search, ChefHat } from 'lucide-react'

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('todos')

  const cardapioData = [
    {
      id: 'spaghetti',
      name: 'Spaghetti Brasilero',
      category: 'pastas',
      categoryName: 'Pastas',
      description: 'Spaghetti al dente preparado com temperos tradicionais brasileiros, molho especial da casa feito com ingredientes frescos e ervas selecionadas. Uma fusão única entre a tradição italiana e os sabores brasileiros.',
      fullDescription: 'Nosso famoso Spaghetti Brasilero é uma criação única que combina a técnica italiana clássica com os sabores autênticos do Brasil. Preparado com spaghetti importado al dente, nosso molho especial é feito diariamente com tomates frescos, cebolas caramelizadas, alho, pimentões coloridos e uma seleção secreta de temperos brasileiros que conferem um sabor inconfundível. Acompanha queijo parmesão ralado na hora e manjericão fresco.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/spaguetti',
      price: 'A partir de R$ 28,90',
      originalPrice: '',
      featured: true,
      prepTime: '15-20 min',
      difficulty: 'Fácil',
      serves: '1-2 pessoas',
      ingredients: ['Spaghetti importado', 'Molho especial da casa', 'Temperos brasileiros', 'Queijo parmesão', 'Manjericão fresco', 'Azeite extra virgem'],
      allergens: ['Glúten', 'Lactose'],
      rating: 4.8,
      reviews: 127
    },
    {
      id: 'nhoque',
      name: 'Nhoque da Casa',
      category: 'pastas',
      categoryName: 'Pastas',
      description: 'Nhoque artesanal feito na casa com batatas frescas selecionadas, acompanhado de molho especial e temperos únicos brasileiros. Receita familiar passada de geração em geração.',
      fullDescription: 'Nosso Nhoque da Casa é uma verdadeira obra de arte culinária, preparado diariamente com batatas frescas especialmente selecionadas. A massa é feita artesanalmente seguindo uma receita familiar tradicional, resultando em nhoques macios e saborosos. Servido com nosso molho especial que combina tomates frescos, manjericão, alho dourado e uma mistura única de temperos brasileiros. Finalizado com queijo parmesão ralado na hora e um fio de azeite extravirgem.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/nhoque',
      price: 'A partir de R$ 32,90',
      originalPrice: '',
      featured: true,
      prepTime: '18-25 min',
      difficulty: 'Médio',
      serves: '1-2 pessoas',
      ingredients: ['Batatas frescas', 'Farinha especial', 'Ovos caipiras', 'Molho da casa', 'Queijo parmesão', 'Manjericão', 'Azeite extravirgem'],
      allergens: ['Glúten', 'Ovos', 'Lactose'],
      rating: 4.9,
      reviews: 89
    }
  ]

  const categories = [
    { id: 'todos', name: 'Todos os Pratos', count: cardapioData.length },
    { id: 'pastas', name: 'Pastas', count: cardapioData.filter(item => item.category === 'pastas').length }
  ]

  const filteredItems = cardapioData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 pt-32">
      <div className="container-custom section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full px-6 py-3 mb-6"
          >
            <ChefHat className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-semibold">Cardápio Completo</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold font-serif text-gray-900 mb-6">
            Nosso
            <span className="text-gradient bg-gradient-to-r from-primary-600 via-accent-500 to-primary-700 bg-clip-text text-transparent"> Cardápio</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore nossa seleção especial de pratos brasileiros únicos, preparados com ingredientes frescos e muito amor
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar pratos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white shadow-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <Filter className="h-5 w-5 text-gray-600" />
              <div className="flex space-x-2">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {category.name} ({category.count})
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8"
        >
          <p className="text-gray-600">
            Mostrando <span className="font-semibold text-primary-600">{filteredItems.length}</span> 
            {filteredItems.length === 1 ? ' prato' : ' pratos'}
            {searchTerm && (
              <span> para "<span className="font-semibold">{searchTerm}</span>"</span>
            )}
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                {/* Image */}
                <div className="relative overflow-hidden h-80">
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
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {item.featured && (
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ⭐ Destaque
                      </span>
                    )}
                    <span className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.categoryName}
                    </span>
                  </div>

                  {/* Prep Time */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{item.prepTime}</span>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span>{item.rating}</span>
                    <span className="text-gray-500">({item.reviews})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold font-serif text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                      {item.name}
                    </h3>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary-600">{item.price}</p>
                      {item.originalPrice && (
                        <p className="text-sm text-gray-500 line-through">{item.originalPrice}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">Serve:</span>
                      <span className="text-gray-600 ml-2">{item.serves}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Dificuldade:</span>
                      <span className="text-gray-600 ml-2">{item.difficulty}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex items-center justify-between">
                    <Link to={`/prato/${item.id}`} className="flex-1 mr-4">
                      <motion.button
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full group/btn flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-2xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        <span>Ver Detalhes</span>
                        <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </motion.button>
                    </Link>

                    <motion.a
                      href="tel:5544991040774"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white border-2 border-primary-500 text-primary-600 px-6 py-3 rounded-2xl font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300"
                    >
                      Pedir
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nenhum prato encontrado</h3>
            <p className="text-gray-600 mb-8">
              Tente ajustar sua busca ou explorar outras categorias
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('todos')
              }}
              className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
            >
              Ver Todos os Pratos
            </motion.button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-20 p-12 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-3xl text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Pronto para Fazer Seu Pedido?
            </h3>
            <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
              Entre em contato conosco e desfrute dos melhores sabores da culinária brasileira no conforto da sua casa
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:5544991040774"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                📞 Fazer Pedido
              </motion.a>
              <Link to="/#contact">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition-all duration-300"
                >
                  Reservar Mesa
                </motion.button>
              </Link>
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
    </div>
  )
}