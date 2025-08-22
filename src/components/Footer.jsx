import React from 'react'
import { motion } from 'framer-motion'
import { UtensilsCrossed, Phone, MapPin, Clock, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Início', href: '/' },
    { name: 'Cardápio', href: '/cardapio' },
    { name: 'Sobre', href: '#about' },
    { name: 'Contato', href: '#contact' }
  ]

  const contactInfo = [
    {
      icon: Phone,
      text: '(44) 99104-0774',
      href: 'tel:5544991040774'
    },
    {
      icon: Mail,
      text: 'ffbrunoff@yahoo.com.br',
      href: 'mailto:ffbrunoff@yahoo.com.br'
    },
    {
      icon: MapPin,
      text: 'Padre Lebret 801, G05 Bloco 03',
      href: 'https://maps.google.com/?q=Padre+Lebret+801+G05+Bloco+03'
    },
    {
      icon: Clock,
      text: 'Seg - Dom: 11h às 23h',
      href: null
    }
  ]

  const handleLinkClick = (href) => {
    if (href && href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 text-white relative overflow-hidden pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
              {/* Logo and Description */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-br from-primary-500 to-accent-500 p-3 rounded-2xl">
                    <UtensilsCrossed className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold font-serif">Abraão</h3>
                    <p className="text-orange-200">Comida Brasileira Autêntica</p>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6 max-w-lg">
                  Há anos servindo os mais autênticos sabores da culinária brasileira. 
                  Nossa paixão é proporcionar experiências gastronômicas inesquecíveis, 
                  combinando tradição familiar com ingredientes frescos e técnicas aperfeiçoadas.
                </p>

                <div className="flex items-center space-x-4">
                  <motion.a
                    href="tel:5544991040774"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Fazer Pedido</span>
                  </motion.a>
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h4 className="text-xl font-bold font-serif mb-6">Links Rápidos</h4>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      {link.href.startsWith('#') ? (
                        <button
                          onClick={() => handleLinkClick(link.href)}
                          className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block"
                        >
                          {link.name}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block"
                        >
                          {link.name}
                        </a>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h4 className="text-xl font-bold font-serif mb-6">Contato</h4>
                <ul className="space-y-4">
                  {contactInfo.map((item, index) => {
                    const IconComponent = item.icon
                    return (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.6 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3"
                      >
                        <div className="bg-white/10 p-2 rounded-lg mt-1">
                          <IconComponent className="h-4 w-4 text-primary-400" />
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm leading-relaxed"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span className="text-gray-300 text-sm leading-relaxed">
                            {item.text}
                          </span>
                        )}
                      </motion.li>
                    )
                  })}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-white/10 py-12"
        >
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto">
              <h4 className="text-2xl font-bold font-serif mb-4">
                Experimente Nossos Sabores Únicos
              </h4>
              <p className="text-gray-300 mb-8">
                Cada prato é preparado com amor e ingredientes selecionados para proporcionar 
                uma experiência gastronômica inesquecível.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/cardapio"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
                >
                  Ver Cardápio
                </motion.a>
                <motion.a
                  href="tel:5544991040774"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
                >
                  Fazer Reserva
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-8">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm"
              >
                © {currentYear} Restaurante Abraão. Todos os direitos reservados.
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center space-x-2 text-gray-400 text-sm"
              >
                <span>Feito com</span>
                <Heart className="h-4 w-4 text-red-400 fill-current" />
                <span>por</span>
                <a
                  href="https://papum.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 transition-colors duration-300 font-semibold"
                >
                  <em>Papum</em>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}