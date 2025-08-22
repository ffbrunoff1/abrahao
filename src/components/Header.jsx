import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, UtensilsCrossed, Phone, MapPin, Clock } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Cardápio', href: '/cardapio' },
    { name: 'Sobre', href: '#about' },
    { name: 'Contato', href: '#contact' }
  ]

  const handleNavClick = (href) => {
    setIsMenuOpen(false)
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const LogoComponent = () => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center space-x-3"
    >
      <div className={`p-2 rounded-xl transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-br from-primary-500 to-accent-500' 
          : 'bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm border border-white/30'
      }`}>
        <UtensilsCrossed className={`h-8 w-8 transition-colors duration-300 ${
          isScrolled ? 'text-white' : 'text-white'
        }`} />
      </div>
      <div className="flex flex-col">
        <h1 className={`text-2xl font-bold font-serif transition-colors duration-300 ${
          isScrolled ? 'text-primary-600' : 'text-white'
        }`}>
          Abraão
        </h1>
        <span className={`text-sm font-medium transition-colors duration-300 ${
          isScrolled ? 'text-accent-600' : 'text-orange-200'
        }`}>
          Comida Brasileira
        </span>
      </div>
    </motion.div>
  )

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100' 
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <Link to="/" onClick={() => handleNavClick('/')}>
              <LogoComponent />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href.startsWith('#') ? '/' : item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-medium transition-all duration-300 hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-primary-600' 
                      : 'text-white hover:text-orange-200'
                  } ${
                    location.pathname === item.href 
                      ? (isScrolled ? 'text-primary-600' : 'text-orange-200') 
                      : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Contact Info */}
            <div className="hidden lg:flex items-center space-x-6">
              <motion.a
                href="tel:5544991040774"
                whileHover={{ scale: 1.05 }}
                className={`flex items-center space-x-2 transition-colors duration-300 ${
                  isScrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-orange-200'
                }`}
              >
                <Phone className="h-4 w-4" />
                <span className="text-sm font-medium">(44) 99104-0774</span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick('#contact')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  isScrolled 
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:from-primary-600 hover:to-accent-600' 
                    : 'bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30'
                } hover:shadow-lg`}
              >
                Reservar Mesa
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/20'
              }`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMenuOpen ? 1 : 0, 
            height: isMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 overflow-hidden"
        >
          <div className="container-custom py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href.startsWith('#') ? '/' : item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-200">
                <a
                  href="tel:5544991040774"
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 py-2 transition-colors duration-300"
                >
                  <Phone className="h-4 w-4" />
                  <span>(44) 99104-0774</span>
                </a>
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full mt-3 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
                >
                  Reservar Mesa
                </button>
              </div>
            </nav>
          </div>
        </motion.div>
      </motion.header>

      {/* Top Info Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-secondary-800 to-secondary-900 text-white py-2 hidden lg:block"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Padre Lebret 801 G05 Bloco 03</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Seg - Dom: 11h às 23h</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span>📞 Delivery: (44) 99104-0774</span>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}