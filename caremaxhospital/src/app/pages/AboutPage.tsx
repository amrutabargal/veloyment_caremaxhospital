import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { Heart, Award, Users, Clock, Target, Eye, Shield, CheckCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AppointmentModal } from '../components/AppointmentModal';
import { PageTransition } from '../components/PageTransition';
import { faqs } from '../data/testimonials';

const timeline = [
  { year: '2001', title: 'Foundation', desc: 'CareMax Hospital was established with 50 beds and a vision to provide affordable healthcare.' },
  { year: '2006', title: 'Expansion', desc: 'Expanded to 200 beds with new departments including Neurology and Orthopedics.' },
  { year: '2010', title: 'NABH Accreditation', desc: 'Received NABH accreditation for quality and patient safety standards.' },
  { year: '2015', title: 'Technology Upgrade', desc: 'Installed 3T MRI, 128-slice CT scanner and upgraded all operation theatres.' },
  { year: '2020', title: '500+ Beds', desc: 'Grew to 500+ beds with 50+ departments and became a leading multispecialty hospital.' },
  { year: '2025', title: 'Best Hospital Award', desc: 'Received Best Hospital Award for excellence in healthcare services.' },
];

const values = [
  { icon: Heart, title: 'Compassion', desc: 'We treat every patient with empathy, kindness, and personal attention.' },
  { icon: Target, title: 'Excellence', desc: 'We strive for excellence in every medical procedure and patient interaction.' },
  { icon: Shield, title: 'Safety', desc: 'Patient safety is our top priority with strict protocols and quality checks.' },
  { icon: Users, title: 'Teamwork', desc: 'Our multidisciplinary team works together for the best patient outcomes.' },
  { icon: Eye, title: 'Transparency', desc: 'We believe in transparent communication with patients about their treatment.' },
  { icon: Award, title: 'Innovation', desc: 'We continuously adopt the latest medical technologies and treatments.' },
];

export default function AboutPage() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
            <span className="text-blue-200 font-semibold uppercase tracking-wider text-sm">Know Us Better</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              About CareMax
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              A trusted name in healthcare delivering world-class medical services with compassion since 2001.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1769147555720-71fc71bfc216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcwODA4MTM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="CareMax Hospital Building"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              {/* Floating stat card */}
              <motion.div
                className="absolute -bottom-8 -right-4 md:right-8 bg-white rounded-xl shadow-xl p-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -4 }}
              >
                <div className="text-center">
                  <AnimatedCounter end={25} suffix="+" className="text-4xl font-bold text-blue-600 block" />
                  <p className="text-gray-600 text-sm font-medium mt-1">Years of Excellence</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Leading Healthcare with Compassion & Technology
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                <p>
                  Founded in 2001, CareMax Hospital has grown from a small 50-bed facility to a leading 500+ bed
                  multispecialty hospital in Worli, Mumbai. Our journey has been driven by a single mission — to make quality
                  healthcare accessible and affordable for every family across Maharashtra and beyond.
                </p>
                <p>
                  With over 100 expert doctors across 50+ departments, we combine clinical expertise with
                  cutting-edge technology to deliver exceptional patient outcomes. Our NABH-accredited facility
                  features state-of-the-art operation theatres, advanced imaging equipment, and dedicated ICU units.
                </p>
                <p>
                  At CareMax, every patient is treated like family. Our patient-centric approach, transparent
                  pricing, and round-the-clock emergency services make us the preferred choice for over 50,000
                  happy patients.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => setIsAppointmentOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                  >
                    Book Appointment
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/contact">
                    <Button className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg">
                      Contact Us
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { end: 100, suffix: '+', label: 'Expert Doctors', icon: Users },
              { end: 50, suffix: '+', label: 'Departments', icon: Award },
              { end: 500, suffix: '+', label: 'Hospital Beds', icon: Heart },
              { end: 50000, suffix: '+', label: 'Happy Patients', icon: CheckCircle },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <stat.icon className="w-8 h-8 text-blue-200 mx-auto mb-3" />
                <AnimatedCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  className="text-4xl md:text-5xl font-bold text-white block"
                  duration={2}
                />
                <p className="text-blue-200 mt-2 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <value.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {value.title}
                </h3>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Milestones
            </h2>
          </motion.div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-start mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md z-10" />

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <motion.div
                    className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
                    whileHover={{ y: -4, scale: 1.02 }}
                  >
                    <span className="text-blue-600 font-bold text-lg">{item.year}</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {item.desc}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Got Questions?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-blue-600" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
              Experience Healthcare Excellence
            </h2>
            <p className="text-blue-200 text-lg mb-8">
              Visit CareMax Hospital and experience the difference of compassionate, world-class healthcare.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setIsAppointmentOpen(true)}
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold"
                >
                  Book Appointment
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/doctors">
                  <Button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg">
                    Meet Our Doctors
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
    </PageTransition>
  );
}
