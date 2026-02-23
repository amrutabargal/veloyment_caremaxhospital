import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, Award, GraduationCap, Clock, Globe, IndianRupee, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { AppointmentModal } from '../components/AppointmentModal';
import { PageTransition } from '../components/PageTransition';
import { doctors } from '../data/doctors';
import { departments } from '../data/departments';

export default function DoctorsPage() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [expandedDoctor, setExpandedDoctor] = useState<number | null>(null);

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.qualification.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = !filterDept || doctor.department === filterDept;
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, filterDept]);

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
            <span className="text-blue-200 font-semibold uppercase tracking-wider text-sm">Medical Experts</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Doctors
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              Meet our team of highly qualified and experienced medical professionals dedicated to your health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-[120px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name, specialty, or qualification..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Department Filter */}
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white min-w-[200px]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.title}</option>
              ))}
            </select>
          </div>

          {/* Active Filters */}
          {(searchQuery || filterDept) && (
            <motion.div
              className="flex items-center gap-2 mt-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-sm text-gray-500">Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}</span>
              {filterDept && (
                <button
                  onClick={() => setFilterDept('')}
                  className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center hover:bg-blue-200 transition-colors"
                >
                  {departments.find(d => d.id === filterDept)?.title}
                  <X className="w-3 h-3 ml-1" />
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center hover:bg-blue-200 transition-colors"
                >
                  "{searchQuery}"
                  <X className="w-3 h-3 ml-1" />
                </button>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length === 0 ? (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Doctors Found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
              <Button
                onClick={() => { setSearchQuery(''); setFilterDept(''); }}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Clear Filters
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredDoctors.map((doctor, index) => (
                  <motion.div
                    key={doctor.id}
                    layout
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -8 }}
                  >
                    {/* Image */}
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
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/40 to-transparent h-20" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {doctor.name}
                      </h3>
                      <p className="text-blue-600 font-medium mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {doctor.specialty}
                      </p>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Award className="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" />
                          <span>{doctor.experience}</span>
                        </div>
                        <div className="flex items-start text-sm text-gray-600">
                          <GraduationCap className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                          <span>{doctor.qualification}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <IndianRupee className="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" />
                          <span>Consultation: Rs. {doctor.consultationFee}</span>
                        </div>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {expandedDoctor === doctor.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-4 space-y-3"
                          >
                            <p className="text-sm text-gray-600 leading-relaxed">{doctor.about}</p>
                            <div className="flex items-center text-sm text-gray-600">
                              <Globe className="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" />
                              <span>{doctor.languages.join(', ')}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" />
                              <span>Available: {doctor.availability.join(', ')}</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button
                        onClick={() => setExpandedDoctor(expandedDoctor === doctor.id ? null : doctor.id)}
                        className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors mb-3 block"
                      >
                        {expandedDoctor === doctor.id ? 'Show Less' : 'View Full Profile'}
                      </button>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={() => { setSelectedDoctor(doctor.name); setSelectedDept(doctor.department); setIsAppointmentOpen(true); }}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                        >
                          Book Appointment
                        </Button>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        preSelectedDepartment={selectedDept}
        preSelectedDoctor={selectedDoctor}
      />
    </PageTransition>
  );
}
