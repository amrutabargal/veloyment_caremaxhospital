import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import {
  Calendar, Clock, User, Search, Ambulance, Star, Quote,
  ArrowRight, Shield, Award, CheckCircle, Stethoscope, HeartPulse
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AppointmentModal } from '../components/AppointmentModal';
import { PageTransition } from '../components/PageTransition';
import { departments } from '../data/departments';
import { doctors } from '../data/doctors';
import { testimonials } from '../data/testimonials';
import { awards } from '../data/testimonials';

export default function HomePage() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('');

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 via-blue-900/70 to-indigo-900/60 z-10" />
          <motion.img
            src="https://images.unsplash.com/photo-1769147555720-71fc71bfc216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcwODA4MTM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Modern Hospital Building"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          />
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
              style={{ left: `${15 + i * 15}%`, top: `${20 + i * 10}%` }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>

        {/* Emergency Banner */}
        <motion.div
          className="absolute top-32 md:top-24 right-4 md:right-8 z-30 bg-red-600 text-white px-4 md:px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Ambulance className="w-5 h-5 animate-pulse" />
          <div>
            <p className="text-xs font-medium">24/7 Emergency</p>
            <p className="text-lg font-bold">+91 108</p>
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <HeartPulse className="w-4 h-4 mr-2 text-blue-300" />
              <span>Trusted by 50,000+ Patients Across India</span>
            </motion.div>
            <h1
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block"
              >
                Advanced Healthcare
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent"
              >
                For Your Family
              </motion.span>
            </h1>
            <motion.p
              className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
              style={{ fontFamily: 'Inter, sans-serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Trusted multispecialty hospital providing world-class medical care with
              compassion, expertise, and cutting-edge technology.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setIsAppointmentOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg shadow-xl shadow-blue-600/30"
                >
                  Book Appointment
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/departments">
                  <Button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl text-lg">
                    Explore Departments
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Appointment Booking Card */}
          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto mt-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-left" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Quick Appointment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors">
                  <User className="w-5 h-5 text-blue-600" />
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-900 focus:outline-none cursor-pointer"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <option value="">Select Specialty</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors">
                <Calendar className="w-5 h-5 text-blue-600" />
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-transparent text-sm text-gray-900 focus:outline-none cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors">
                <Clock className="w-5 h-5 text-blue-600" />
                <select
                  className="w-full bg-transparent text-sm text-gray-900 focus:outline-none cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <option value="">Select Time</option>
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>02:00 PM</option>
                  <option>03:00 PM</option>
                  <option>04:00 PM</option>
                  <option>05:00 PM</option>
                </select>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => setIsAppointmentOpen(true)}
                  className="w-full h-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center space-x-2 min-h-[56px]"
                >
                  <Search className="w-5 h-5" />
                  <span style={{ fontFamily: 'Inter, sans-serif' }}>Find Doctor</span>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto pb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            {[
              { end: 100, suffix: '+', label: 'Expert Doctors' },
              { end: 50, suffix: '+', label: 'Departments' },
              { end: 500, suffix: '+', label: 'Beds' },
              { end: 24, suffix: '/7', label: 'Emergency Care' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
              >
                <AnimatedCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  className="text-4xl font-bold block"
                  duration={2}
                />
                <p className="text-gray-300 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 bg-white rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Our Specialties</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Medical Departments
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Comprehensive medical specialties with expert doctors and modern technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.slice(0, 6).map((dept, index) => (
              <motion.div
                key={dept.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
                  <motion.div
                    className={`absolute bottom-4 left-4 flex items-center justify-center w-12 h-12 bg-gradient-to-br ${dept.color} rounded-full shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <dept.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {dept.title}
                  </h3>
                  <p className="text-gray-600 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {dept.shortDesc}
                  </p>
                  <div className="flex items-center text-sm text-blue-600 mb-6">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    <span style={{ fontFamily: 'Inter, sans-serif' }}>{dept.doctors}</span>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => setIsAppointmentOpen(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                      Book Appointment
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/departments">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg transition-all">
                  View All Departments
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Medical Experts</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Expert Doctors
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Meet our team of highly qualified and experienced medical professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {doctors.slice(0, 4).map((doctor, index) => (
              <motion.div
                key={doctor.id}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center space-x-1 shadow-md">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-900">{doctor.rating}</span>
                    <span className="text-xs text-gray-400">({doctor.reviews})</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {doctor.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {doctor.specialty}
                  </p>
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <Award className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{doctor.experience}</span>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => setIsAppointmentOpen(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                      Book Appointment
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/doctors">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg transition-all">
                  View All Doctors
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Why Choose CareMax?
            </h2>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              We combine expertise with compassion to deliver the best healthcare experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { end: 100, suffix: '+', label: 'Expert Doctors', desc: 'Highly qualified specialists' },
              { end: 50, suffix: '+', label: 'Departments', desc: 'Medical specialties' },
              { end: 25, suffix: '+', label: 'Years Experience', desc: 'Trusted healthcare' },
              { end: 50000, suffix: '+', label: 'Happy Patients', desc: 'And counting' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <AnimatedCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  className="text-4xl md:text-5xl font-bold text-white block"
                  duration={2.5}
                />
                <p className="text-white font-semibold mt-2 text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {stat.label}
                </p>
                <p className="text-blue-200 text-sm mt-1">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Patient Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Stories of healing and recovery from our satisfied patients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-200" />
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 relative z-10 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-200"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.condition}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Awards */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-center text-gray-500 mb-8 uppercase tracking-wider text-sm font-semibold">
              Awards & Accreditations
            </p>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -4 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center group hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 mb-2 shadow-md">
                    <span className="text-xl font-bold text-blue-600 group-hover:text-white transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {award.abbr}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 text-center font-medium">{award.title}</p>
                  <p className="text-xs text-gray-400">{award.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Need Medical Assistance?
            </h2>
            <p className="text-blue-200 text-lg mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              Book your appointment today and get the best medical care from our expert team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setIsAppointmentOpen(true)}
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold shadow-xl"
                >
                  Book Appointment
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/contact">
                  <Button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        preSelectedDepartment={selectedDepartment}
      />
    </PageTransition>
  );
}
