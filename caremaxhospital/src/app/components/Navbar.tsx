import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { Button } from './ui/button';
import { AppointmentModal } from './AppointmentModal';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Departments', path: '/departments' },
    { name: 'Services', path: '/services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || !isHomePage
            ? 'bg-white shadow-lg'
            : 'bg-white/10 backdrop-blur-md'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Top Bar */}
        <div className={`hidden md:block transition-all duration-300 ${isScrolled || !isHomePage ? 'bg-blue-600' : 'bg-blue-600/80'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10 text-sm text-white">
            <div className="flex items-center space-x-6">
              <a href="tel:+912249876543" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
                <Phone className="w-3.5 h-3.5" />
                <span>+91 22 4987 6543</span>
              </a>
              <a href="mailto:care@caremaxhospital.in" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
                <Mail className="w-3.5 h-3.5" />
                <span>care@caremaxhospital.in</span>
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-blue-200">Mon - Sat: 8:00 AM - 8:00 PM</span>
              <span className="bg-red-500 px-3 py-0.5 rounded-full text-xs font-semibold animate-pulse">
                Emergency: 108
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <Link to="/" className="flex items-center space-x-2">
                <motion.div
                  className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>C</span>
                </motion.div>
                <span
                  className={`text-2xl font-semibold transition-colors duration-300 ${
                    isScrolled || !isHomePage ? 'text-gray-900' : 'text-white'
                  }`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  CareMax Hospital
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? isScrolled || !isHomePage
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-white bg-white/20'
                        : isScrolled || !isHomePage
                          ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`
                  }
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"
                          layoutId="activeNav"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setIsAppointmentOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-blue-600/30 font-semibold"
                >
                  Book Appointment
                </Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden transition-colors ${isScrolled || !isHomePage ? 'text-gray-700' : 'text-white'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `block py-3 px-4 rounded-lg transition-all ${
                          isActive
                            ? 'text-blue-600 bg-blue-50 font-semibold'
                            : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                        }`
                      }
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4"
                >
                  <Button
                    onClick={() => { setIsAppointmentOpen(true); setIsMobileMenuOpen(false); }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                  >
                    Book Appointment
                  </Button>
                </motion.div>
                {/* Mobile Contact Info */}
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <a href="tel:+912249876543" className="flex items-center space-x-2 text-gray-600 text-sm py-1">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span>+91 22 4987 6543</span>
                  </a>
                  <a href="mailto:care@caremaxhospital.in" className="flex items-center space-x-2 text-gray-600 text-sm py-1">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>care@caremaxhospital.in</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
    </>
  );
}
