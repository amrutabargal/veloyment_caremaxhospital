import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Star, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { AppointmentModal } from '../components/AppointmentModal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageTransition } from '../components/PageTransition';
import { services } from '../data/services';
import { healthPackages } from '../data/testimonials';

export default function ServicesPage() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

  const featuredServices = services.filter(s => s.featured);
  const otherServices = services.filter(s => !s.featured);

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full" />
          <div className="absolute bottom-0 left-10 w-48 h-48 bg-white rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-200 font-semibold uppercase tracking-wider text-sm">What We Offer</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Services
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              Comprehensive healthcare services with advanced medical technology and compassionate care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Featured</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Key Healthcare Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {featuredServices.map((service, index) => (
              <motion.div
                key={service.id}
                className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/95 via-blue-900/60 to-transparent flex flex-col justify-end p-8">
                  <motion.div
                    className="flex items-center justify-center w-14 h-14 bg-blue-600 rounded-xl mb-4 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-gray-200 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {service.detailedDesc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <span key={i} className="text-xs bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Services */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">More Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Additional Healthcare Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 group border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4 group-hover:bg-blue-600 transition-colors duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <service.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {service.detailedDesc}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 shadow-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Why Choose CareMax Hospital?
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { end: 100, suffix: '+', label: 'Expert Doctors' },
                { end: 50, suffix: '+', label: 'Medical Departments' },
                { end: 25, suffix: '+', label: 'Years of Experience' },
                { end: 50000, suffix: '+', label: 'Happy Patients' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    className="text-3xl md:text-4xl font-bold text-white block"
                    duration={2}
                  />
                  <p className="text-blue-200 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Health Checkup Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Health Packages</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Preventive Health Checkup Packages
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Choose the right health checkup package for you and your family.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className={`relative rounded-2xl overflow-hidden border-2 transition-all ${pkg.recommended ? 'border-blue-600 shadow-2xl shadow-blue-600/20 scale-[1.02]' : 'border-gray-200 shadow-lg hover:shadow-xl'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                {pkg.recommended && (
                  <div className="bg-blue-600 text-white text-center py-1.5 text-sm font-semibold flex items-center justify-center">
                    <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" /> Most Popular
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>{pkg.name}</h3>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-bold text-blue-600 flex items-center"><IndianRupee className="w-5 h-5" />{pkg.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through">Rs. {pkg.originalPrice.toLocaleString()}</span>
                  </div>
                  <p className="text-green-600 text-sm font-medium mb-4">Save {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}%</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span>{pkg.tests} Tests</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="space-y-2 mb-6 max-h-48 overflow-y-auto">
                    {pkg.includes.map((item, i) => (
                      <div key={i} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => {
                        toast.success(`${pkg.name} selected!`, { description: 'Opening booking form...' });
                        setIsAppointmentOpen(true);
                      }}
                      className={`w-full py-3 rounded-lg font-semibold ${pkg.recommended ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}
                    >
                      Book Now - Rs. {pkg.price.toLocaleString()}
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Need Our Services?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Book an appointment today and experience world-class healthcare at CareMax Hospital.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setIsAppointmentOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl shadow-blue-600/30"
              >
                Book Appointment
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
    </PageTransition>
  );
}
