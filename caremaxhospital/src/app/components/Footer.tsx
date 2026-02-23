import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Heart, ArrowUp, Send } from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Button } from './ui/button';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    try {
      const subs = JSON.parse(localStorage.getItem('caremax_newsletter') || '[]');
      subs.push({ email, subscribedAt: new Date().toISOString() });
      localStorage.setItem('caremax_newsletter', JSON.stringify(subs));
    } catch { /* skip */ }
    setSubscribed(true);
    toast.success('Subscribed Successfully!', { description: 'You will receive our health tips and updates.' });
    setTimeout(() => { setSubscribed(false); setEmail(''); }, 3000);
  };
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        className="absolute -top-6 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 transition-colors"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </motion.button>

      {/* Main Footer */}
      <div className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>C</span>
                </div>
                <span className="text-2xl font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  CareMax Hospital
                </span>
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                Providing world-class healthcare services with compassion and excellence across India since 2001.
              </p>
              <div className="flex space-x-3">
                {[
                  { icon: Facebook, href: '#', label: 'Facebook' },
                  { icon: Twitter, href: '#', label: 'Twitter' },
                  { icon: Instagram, href: '#', label: 'Instagram' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-6 relative" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Quick Links
                <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-600 -mb-2" />
              </h3>
              <ul className="space-y-3 mt-4">
                {[
                  { name: 'About Us', path: '/about' },
                  { name: 'Departments', path: '/departments' },
                  { name: 'Our Doctors', path: '/doctors' },
                  { name: 'Services', path: '/services' },
                  { name: 'Book Appointment', path: '/appointment' },
                  { name: 'Contact Us', path: '/contact' },
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center group"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all duration-200 mr-0 group-hover:mr-2" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-6 relative" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Our Services
                <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-600 -mb-2" />
              </h3>
              <ul className="space-y-3 mt-4">
                {['24/7 Emergency', 'Diagnostic Lab', 'Radiology', 'ICU & NICU', 'Pharmacy', 'Health Checkups'].map((service, index) => (
                  <li key={index}>
                    <Link
                      to="/services"
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center group"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all duration-200 mr-0 group-hover:mr-2" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-6 relative" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Contact Us
                <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-600 -mb-2" />
              </h3>
              <div className="space-y-4 mt-4">
                <div className="flex items-start space-x-3 group">
                  <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Plot No. 47, Dr. Annie Besant Road,<br />
                    Worli, Mumbai, Maharashtra 400018<br />
                    India
                  </p>
                </div>
                <a href="tel:+912249876543" className="flex items-center space-x-3 group">
                  <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-400 group-hover:text-blue-400 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                    +91 22 4987 6543
                  </span>
                </a>
                <a href="mailto:care@caremaxhospital.in" className="flex items-center space-x-3 group">
                  <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-400 group-hover:text-blue-400 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                    care@caremaxhospital.in
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Newsletter */}
          <motion.div
            className="mb-12 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl p-8 border border-blue-500/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Subscribe to Health Tips
                </h3>
                <p className="text-gray-400 text-sm">Get weekly health tips, news and special offers from CareMax Hospital.</p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 md:w-64"
                />
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="submit"
                    disabled={subscribed}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                  >
                    {subscribed ? 'Subscribed!' : <><Send className="w-4 h-4 mr-1" /> Subscribe</>}
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-gray-400 text-sm mb-4 md:mb-0 flex items-center" style={{ fontFamily: 'Inter, sans-serif' }}>
              &copy; 2026 CareMax Hospital. Made with <Heart className="w-3.5 h-3.5 text-red-500 mx-1 fill-red-500" /> in India
            </p>
            <div className="flex space-x-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
