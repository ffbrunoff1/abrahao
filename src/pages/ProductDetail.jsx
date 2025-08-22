import React from 'react'
import { motion } from 'framer-motion'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Star, AlertTriangle, ChefHat, Phone, Heart, Share2 } from 'lucide-react'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const cardapioData = {
    'spaghetti': {
      id: 'spaghetti',
      name: 'Spaghetti Brasilero',
      category: 'Pastas',
      description: 'Spaghetti al dente preparado com temperos tradicionais brasileiros, molho especial da casa feito com ingredientes frescos e ervas selecionadas.',
      fullDescription: 'Nosso famoso Spaghetti Brasilero é uma criação única que combina a técnica italiana clássica com os sabores autênticos do Brasil. Preparado com spaghetti importado al dente, nosso molho especial é feito diariamente com tomates frescos, cebolas caramelizadas, alho, pimentões coloridos e uma seleção secreta de temperos brasileiros que conferem um sabor inconfundível. Acompanha queijo parmesão ralado na hora e manjericão fresco.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/spaguetti',
      price: 'A partir de R$ 28,90',
      originalPrice: 'R$ 35,90',
      prepTime: '15-20 min',
      difficulty: 'Fácil',
      serves: '1-2 pessoas',
      ingredients: [
        'Spaghetti importado de qualidade premium',
        'Molho especial da casa (receita secreta)',
        'Temperos brasileiros selecionados',
        'Queijo parmesão ralado na hora',
        'Manjericão fresco do nosso hortal',
        'Azeite extravirgem português',
        'Tomates italianos San Marzano',
        'Cebolas caramelizadas',
        'Alho dourado',
        'Pimentões coloridos frescos'
      ],
      allergens: ['Glúten', 'Lactose'],
      nutritionalInfo: {
        calories: '425 kcal',
        protein: '18g',
        carbs: '52g',
        fat: '16g',
        fiber: '4g'
      },
      rating: 4.8,
      reviews: 127,
      featured: true,
      chef: 'Chef Abraão',
      story: 'Este prato nasceu da paixão do Chef Abraão em unir suas raízes brasileiras com a técnica italiana aprendida durante seus anos de estudo na Toscana. O resultado é uma explosão de sabores que desperta memórias afetivas e cria novas experiências gustativas.',
      tips: [
        'Sirva imediatamente após o preparo para manter a textura al dente',
        'Acompanha perfeitamente com uma taça de vinho tinto',
        'Para vegetarianos, oferecemos versão sem queijo',
        'Pode ser preparado com massa sem glúten sob encomenda'
      ]
    },
    'nhoque': {
      id: 'nhoque',
      name: 'Nhoque da Casa',
      category: 'Pastas',
      description: 'Nhoque artesanal feito na casa com batatas frescas selecionadas, acompanhado de molho especial e temperos únicos brasileiros.',
      fullDescription: 'Nosso Nhoque da Casa é uma verdadeira obra de arte culinária, preparado diariamente com batatas frescas especialmente selecionadas. A massa é feita artesanalmente seguindo uma receita familiar tradicional, resultando em nhoques macios e saborosos. Servido com nosso molho especial que combina tomates frescos, manjericão, alho dourado e uma mistura única de temperos brasileiros. Finalizado com queijo parmesão ralado na hora e um fio de azeite extravirgem.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/nhoque',
      price: 'A partir de R$ 32,90',
      originalPrice: 'R$ 38,90',
      prepTime: '18-25 min',
      difficulty: 'Médio',
      serves: '1-2 pessoas',
      ingredients: [
        'Batatas frescas especiais para nhoque',
        'Farinha 00 italiana importada',
        'Ovos caipiras orgânicos',
        'Molho da casa (receita da avó)',
        'Queijo parmesão Reggiano DOP',
        'Manjericão fresco cultivado na casa',
        'Azeite extravirgem da Toscana',
        'Sal marinho de Guaranda',
        'Pimenta-do-reino moída na hora',
        'Noz-moscada ralada fresca'
      ],
      allergens: ['Glúten', 'Ovos', 'Lactose'],
      nutritionalInfo: {
        calories: '485 kcal',
        protein: '22g',
        carbs: '58g',
        fat: '18g',
        fiber: '5g'
      },
      rating: 4.9,
      reviews: 89,
      featured: true,
      chef: 'Chef Abraão',
      story: 'Receita passada pela avó italiana do Chef Abraão, que emigrou para o Brasil nos anos 50. Cada nhoque é moldado à mão, mantendo a tradição familiar viva há mais de 70 anos. O segredo está na seleção das batatas e no ponto exato da massa.',
      tips: [
        'O nhoque fica mais saboroso quando acompanhado do molho quente',
        'Perfeito para ocasiões especiais e jantares românticos',
        'Sugerimos acompanhar com salada verde simples',
        'Versão vegana disponível com massa sem ovos'
      ]
    }
  }

  const product = cardapioData[id]

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Prato não encontrado</h1>
          <p className="text-gray-600 mb-8">O prato que você está procurando não existe.</p>
          <Link to="/cardapio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
            >
              Ver Cardápio
            </motion.button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 pt-32">
      <div className="container-custom section-padding">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Voltar</span>
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.target.src = `https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`
                  e.target.alt = "Prato não disponível"
                }}
              />
              
              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col space-y-3">
                {product.featured && (
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    ⭐ Prato Especial
                  </span>
                )}
                <span className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {product.category}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="absolute top-6 right-6 flex flex-col space-y-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all duration-300"
                >
                  <Heart className="h-5 w-5 text-red-500" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all duration-300"
                >
                  <Share2 className="h-5 w-5 text-gray-600" />
                </motion.button>
              </div>

              {/* Rating */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="font-bold text-gray-900">{product.rating}</span>
                <span className="text-gray-600">({product.reviews} avaliações)</span>
              </div>
            </div>

            {/* Additional Images */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 * index, duration: 0.6 }}
                  className="relative overflow-hidden rounded-2xl h-24 bg-gradient-to-br from-gray-100 to-gray-200"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Foto {index + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Header */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-4"
              >
                {product.name}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex items-center space-x-6 mb-6"
              >
                <div className="text-3xl font-bold text-primary-600">{product.price}</div>
                {product.originalPrice && (
                  <div className="text-xl text-gray-500 line-through">{product.originalPrice}</div>
                )}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-gray-600 leading-relaxed mb-6"
              >
                {product.fullDescription}
              </motion.p>
            </div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-3 gap-4"
            >
              <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Clock className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{product.prepTime}</p>
                <p className="text-xs text-gray-600">Preparo</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Users className="h-6 w-6 text-accent-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{product.serves}</p>
                <p className="text-xs text-gray-600">Porção</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <ChefHat className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{product.difficulty}</p>
                <p className="text-xs text-gray-600">Preparo</p>
              </div>
            </motion.div>

            {/* Ingredients */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ingredientes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"></div>
                    <span className="text-gray-700 text-sm">{ingredient}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Allergens */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="bg-orange-50 border border-orange-200 rounded-2xl p-6"
            >
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <h3 className="text-lg font-bold text-orange-900">Alérgenos</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.allergens.map((allergen, index) => (
                  <span
                    key={index}
                    className="bg-orange-200 text-orange-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="tel:5544991040774"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-primary-600 hover:to-accent-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
              >
                <Phone className="h-5 w-5" />
                <span>Fazer Pedido</span>
              </motion.a>

              <Link to="/#contact" className="flex-1">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white border-2 border-primary-500 text-primary-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-500 hover:text-white transition-all duration-300"
                >
                  Reservar Mesa
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Additional Content */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16">
          {/* Chef's Story */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-2xl font-bold font-serif text-gray-900 mb-6">História do Prato</h3>
            <p className="text-gray-600 leading-relaxed mb-6">{product.story}</p>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{product.chef}</p>
                <p className="text-sm text-gray-600">Chef Executivo</p>
              </div>
            </div>
          </motion.div>

          {/* Tips and Nutritional Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Nutritional Info */}
            <div className="bg-gradient-to-br from-accent-50 to-primary-50 rounded-2xl p-6 border border-accent-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Informações Nutricionais</h4>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{value}</p>
                    <p className="text-sm text-gray-600 capitalize">{key === 'calories' ? 'Calorias' : key === 'protein' ? 'Proteína' : key === 'carbs' ? 'Carboidratos' : key === 'fat' ? 'Gordura' : 'Fibra'}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Dicas do Chef</h4>
              <ul className="space-y-3">
                {product.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mt-2"></div>
                    <span className="text-gray-600">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold font-serif text-gray-900 mb-12 text-center">
            Outros Pratos Especiais
          </h3>

          <div className="grid lg:grid-cols-2 gap-8">
            {Object.values(cardapioData)
              .filter(item => item.id !== product.id)
              .map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h4>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary-600">{item.price}</span>
                      <Link to={`/prato/${item.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-2 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
                        >
                          Ver Detalhes
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}