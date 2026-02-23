import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from './ui/button';
import { departments } from '../data/departments';
import { doctors } from '../data/doctors';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedDepartment?: string;
  preSelectedDoctor?: string;
}

export function AppointmentModal({ isOpen, onClose, preSelectedDepartment = '', preSelectedDoctor = '' }: AppointmentModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    department: '',
    doctor: '',
    date: '',
    time: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync pre-selected values when props change
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        department: preSelectedDepartment || prev.department,
        doctor: preSelectedDoctor || prev.doctor,
      }));
    }
  }, [isOpen, preSelectedDepartment, preSelectedDoctor]);

  const filteredDoctors = formData.department
    ? doctors.filter(d => d.department === formData.department)
    : doctors;

  const selectedDoctorInfo = doctors.find(d => d.name === formData.doctor);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = 'Enter valid 10-digit phone';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter valid email';
    if (!formData.department) newErrors.department = 'Select a department';
    if (!formData.date) newErrors.date = 'Select a date';
    if (!formData.time) newErrors.time = 'Select a time';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveBooking = (booking: typeof formData) => {
    try {
      const existingBookings = JSON.parse(localStorage.getItem('caremax_bookings') || '[]');
      const newBooking = {
        ...booking,
        id: Date.now(),
        bookedAt: new Date().toISOString(),
        status: 'confirmed',
        departmentName: departments.find(d => d.id === booking.department)?.title || booking.department,
      };
      existingBookings.push(newBooking);
      localStorage.setItem('caremax_bookings', JSON.stringify(existingBookings));
    } catch {
      // localStorage not available
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      saveBooking(formData);
      setIsSubmitted(true);

      toast.success('Appointment Booked Successfully!', {
        description: `${departments.find(d => d.id === formData.department)?.title} - ${formData.date} at ${formData.time}`,
        duration: 5000,
      });

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', email: '', department: '', doctor: '', date: '', time: '', message: '' });
        onClose();
      }, 3000);
    } else {
      toast.error('Please fill in all required fields', {
        description: 'Check the highlighted fields and try again.',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (name === 'department') {
      setFormData(prev => ({ ...prev, doctor: '', [name]: value }));
    }
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
    '04:30 PM', '05:00 PM', '05:30 PM',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-t-2xl z-10">
              <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-bold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Book an Appointment
              </h2>
              <p className="text-blue-100 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                Fill in the details below to schedule your visit
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                className="p-12 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', damping: 10 }}
                >
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Appointment Booked!
                </h3>
                <p className="text-gray-600 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  We will send you a confirmation on your email and phone.
                </p>
                <div className="bg-blue-50 rounded-xl p-4 text-left text-sm space-y-1 max-w-sm mx-auto">
                  <p><strong>Department:</strong> {departments.find(d => d.id === formData.department)?.title}</p>
                  {formData.doctor && <p><strong>Doctor:</strong> {formData.doctor}</p>}
                  <p><strong>Date:</strong> {formData.date}</p>
                  <p><strong>Time:</strong> {formData.time}</p>
                  {selectedDoctorInfo && (
                    <p className="text-green-600 font-semibold pt-1">Consultation Fee: Rs. {selectedDoctorInfo.consultationFee}</p>
                  )}
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <User className="w-4 h-4 inline mr-1" />Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Phone className="w-4 h-4 inline mr-1" />Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter 10-digit phone"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Mail className="w-4 h-4 inline mr-1" />Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Department & Doctor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white ${errors.department ? 'border-red-500' : 'border-gray-300'}`}
                    >
                      <option value="">Select Department</option>
                      {departments.map(dept => (
                        <option key={dept.id} value={dept.id}>{dept.title}</option>
                      ))}
                    </select>
                    {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Doctor (Optional)</label>
                    <select
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white"
                    >
                      <option value="">Any Available Doctor</option>
                      {filteredDoctors.map(doc => (
                        <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialty}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Doctor Info */}
                {selectedDoctorInfo && (
                  <motion.div
                    className="bg-blue-50 rounded-lg p-3 flex items-center space-x-3"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <img src={selectedDoctorInfo.image} alt={selectedDoctorInfo.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{selectedDoctorInfo.name}</p>
                      <p className="text-xs text-blue-600">{selectedDoctorInfo.specialty} - {selectedDoctorInfo.experience}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Fee</p>
                      <p className="font-bold text-green-600 flex items-center"><IndianRupee className="w-3 h-3" />{selectedDoctorInfo.consultationFee}</p>
                    </div>
                  </motion.div>
                )}

                {/* Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Calendar className="w-4 h-4 inline mr-1" />Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.date ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Clock className="w-4 h-4 inline mr-1" />Time *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white ${errors.time ? 'border-red-500' : 'border-gray-300'}`}
                    >
                      <option value="">Select Time</option>
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <MessageSquare className="w-4 h-4 inline mr-1" />Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your symptoms or reason for visit"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg text-lg font-semibold shadow-lg"
                  >
                    Confirm Appointment
                  </Button>
                </motion.div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
