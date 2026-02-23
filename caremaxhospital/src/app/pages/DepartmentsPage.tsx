import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { AppointmentModal } from '../components/AppointmentModal';
import { PageTransition } from '../components/PageTransition';
import { departments } from '../data/departments';

export default function DepartmentsPage() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState('');
  const [expandedDept, setExpandedDept] = useState<string | null>(null);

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
            <span className="text-blue-200 font-semibold uppercase tracking-wider text-sm">Our Specialties</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Medical Departments
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              Comprehensive medical specialties with expert doctors, modern technology, and world-class facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
                  <motion.div
                    className={`absolute bottom-4 left-4 flex items-center justify-center w-14 h-14 bg-gradient-to-br ${dept.color} rounded-xl shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <dept.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <div className="flex items-center text-sm text-blue-600 font-medium">
                      <Stethoscope className="w-3.5 h-3.5 mr-1" />
                      {dept.doctors}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {dept.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {expandedDept === dept.id ? dept.description : dept.shortDesc}
                  </p>

                  {/* Treatments */}
                  <AnimatePresence>
                    {expandedDept === dept.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-4"
                      >
                        <p className="text-sm font-semibold text-gray-900 mb-2">Key Treatments:</p>
                        <div className="space-y-1.5">
                          {dept.treatments.map((treatment, i) => (
                            <motion.div
                              key={treatment}
                              className="flex items-center text-sm text-gray-600"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {treatment}
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => setExpandedDept(expandedDept === dept.id ? null : dept.id)}
                    className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors mb-4 flex items-center"
                  >
                    {expandedDept === dept.id ? 'Show Less' : 'View Treatments'}
                    <ArrowRight className={`w-4 h-4 ml-1 transition-transform ${expandedDept === dept.id ? 'rotate-90' : ''}`} />
                  </button>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => { setSelectedDept(dept.id); setIsAppointmentOpen(true); }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                      Book Appointment
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Can't find your specialty?
            </h2>
            <p className="text-blue-200 text-lg mb-8">
              Contact us and we'll help you find the right department for your needs.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setIsAppointmentOpen(true)}
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold"
              >
                Get in Touch
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        preSelectedDepartment={selectedDept}
      />
    </PageTransition>
  );
}
