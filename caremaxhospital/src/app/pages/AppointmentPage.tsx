import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import {
  Calendar, Clock, User, Phone, Mail, MessageSquare,
  CheckCircle, Stethoscope, FileText, CreditCard, ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { PageTransition } from '../components/PageTransition';
import { departments } from '../data/departments';
import { doctors } from '../data/doctors';

export default function AppointmentPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    department: '',
    doctor: '',
    date: '',
    time: '',
    visitType: 'first',
    message: '',
    insurance: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filteredDoctors = formData.department
    ? doctors.filter(d => d.department === formData.department)
    : doctors;

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
    '04:30 PM', '05:00 PM', '05:30 PM',
  ];

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
      else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = 'Enter valid 10-digit phone';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter valid email';
      if (!formData.age.trim()) newErrors.age = 'Age is required';
      if (!formData.gender) newErrors.gender = 'Select gender';
    }

    if (currentStep === 2) {
      if (!formData.department) newErrors.department = 'Select department';
      if (!formData.date) newErrors.date = 'Select date';
      if (!formData.time) newErrors.time = 'Select time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(step)) {
      // Save booking to localStorage
      try {
        const existingBookings = JSON.parse(localStorage.getItem('caremax_bookings') || '[]');
        const newBooking = {
          ...formData,
          id: Date.now(),
          bookedAt: new Date().toISOString(),
          status: 'confirmed',
          departmentName: departments.find(d => d.id === formData.department)?.title || formData.department,
        };
        existingBookings.push(newBooking);
        localStorage.setItem('caremax_bookings', JSON.stringify(existingBookings));
      } catch { /* skip */ }

      setIsSubmitted(true);
      toast.success('Appointment Booked Successfully!', {
        description: `${departments.find(d => d.id === formData.department)?.title} on ${formData.date} at ${formData.time}`,
        duration: 6000,
      });
    } else {
      toast.error('Please fill all required fields');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (name === 'department') {
      setFormData(prev => ({ ...prev, doctor: '', [name]: value }));
    }
  };

  const selectedDoctorInfo = doctors.find(d => d.name === formData.doctor);

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Appointment', icon: Calendar },
    { number: 3, title: 'Confirm', icon: CheckCircle },
  ];

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-blue-200 font-semibold uppercase tracking-wider text-sm">Schedule a Visit</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Book Appointment
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              Schedule your appointment in 3 simple steps. We'll confirm within minutes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Step Indicator */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <motion.div
                  className={`flex items-center justify-center w-12 h-12 rounded-full font-bold transition-all ${
                    step >= s.number
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                  animate={step >= s.number ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {isSubmitted && s.number === 3 ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <s.icon className="w-5 h-5" />
                  )}
                </motion.div>
                <span className={`hidden sm:block ml-3 font-medium ${step >= s.number ? 'text-blue-600' : 'text-gray-400'}`}>
                  {s.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 sm:w-32 h-0.5 mx-4 transition-colors ${step > s.number ? 'bg-blue-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <motion.div
              className="bg-white rounded-2xl shadow-xl p-12 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 10 }}
              >
                <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Appointment Booked Successfully!
              </h2>
              <p className="text-gray-600 text-lg mb-2">
                Your appointment has been scheduled.
              </p>

              <div className="bg-blue-50 rounded-xl p-6 mt-6 mb-8 text-left max-w-md mx-auto">
                <h3 className="font-semibold text-gray-900 mb-3">Appointment Details:</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><strong>Patient:</strong> {formData.name}</p>
                  <p><strong>Department:</strong> {departments.find(d => d.id === formData.department)?.title}</p>
                  {formData.doctor && <p><strong>Doctor:</strong> {formData.doctor}</p>}
                  <p><strong>Date:</strong> {formData.date}</p>
                  <p><strong>Time:</strong> {formData.time}</p>
                </div>
              </div>

              <p className="text-gray-500 text-sm mb-8">
                A confirmation has been sent to {formData.email} and {formData.phone}.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
                    Back to Home
                  </Button>
                </Link>
                <Button
                  onClick={() => { setIsSubmitted(false); setStep(1); setFormData({ name: '', phone: '', email: '', age: '', gender: '', department: '', doctor: '', date: '', time: '', visitType: 'first', message: '', insurance: '' }); }}
                  className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg"
                >
                  Book Another
                </Button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-8"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    <User className="w-6 h-6 inline mr-2 text-blue-600" />
                    Personal Information
                  </h2>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name"
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit phone"
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com"
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Age *</label>
                        <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Your age" min="0" max="150"
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.age ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender *</label>
                        <select name="gender" value={formData.gender} onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}>
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Insurance (Optional)</label>
                      <input type="text" name="insurance" value={formData.insurance} onChange={handleChange} placeholder="Insurance provider name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>

                  <div className="flex justify-end mt-8">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button type="button" onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg">
                        Next Step
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Appointment Details */}
              {step === 2 && (
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-8"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    <Calendar className="w-6 h-6 inline mr-2 text-blue-600" />
                    Appointment Details
                  </h2>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Department *</label>
                        <select name="department" value={formData.department} onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.department ? 'border-red-500' : 'border-gray-300'}`}>
                          <option value="">Select Department</option>
                          {departments.map(dept => <option key={dept.id} value={dept.id}>{dept.title}</option>)}
                        </select>
                        {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Doctor (Optional)</label>
                        <select name="doctor" value={formData.doctor} onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                          <option value="">Any Available Doctor</option>
                          {filteredDoctors.map(doc => <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialty}</option>)}
                        </select>
                      </div>
                    </div>

                    {selectedDoctorInfo && (
                      <motion.div
                        className="bg-blue-50 rounded-xl p-4 flex items-center space-x-4"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <img src={selectedDoctorInfo.image} alt={selectedDoctorInfo.name} className="w-14 h-14 rounded-full object-cover" />
                        <div>
                          <p className="font-semibold text-gray-900">{selectedDoctorInfo.name}</p>
                          <p className="text-sm text-blue-600">{selectedDoctorInfo.specialty} - {selectedDoctorInfo.experience}</p>
                          <p className="text-xs text-gray-500">Available: {selectedDoctorInfo.availability.join(', ')}</p>
                        </div>
                      </motion.div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Date *</label>
                        <input type="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.date ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Time *</label>
                        <select name="time" value={formData.time} onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.time ? 'border-red-500' : 'border-gray-300'}`}>
                          <option value="">Select Time Slot</option>
                          {timeSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
                        </select>
                        {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Visit Type</label>
                      <div className="flex space-x-4">
                        {['first', 'followup'].map(type => (
                          <label key={type} className={`flex-1 flex items-center justify-center px-4 py-3 border rounded-xl cursor-pointer transition-all ${formData.visitType === type ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
                            <input type="radio" name="visitType" value={type} checked={formData.visitType === type} onChange={handleChange} className="hidden" />
                            {type === 'first' ? 'First Visit' : 'Follow-up'}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Symptoms / Reason (Optional)</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Describe your symptoms or reason for visit" rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <Button type="button" onClick={() => setStep(1)} className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 rounded-lg">
                      Back
                    </Button>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button type="button" onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg">
                        Review & Confirm
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review & Confirm */}
              {step === 3 && (
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-8"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    <FileText className="w-6 h-6 inline mr-2 text-blue-600" />
                    Review Your Appointment
                  </h2>

                  <div className="space-y-6">
                    {/* Patient Info */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <User className="w-5 h-5 mr-2 text-blue-600" />Patient Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Name:</span> <span className="font-medium">{formData.name}</span></p>
                        <p><span className="text-gray-500">Phone:</span> <span className="font-medium">{formData.phone}</span></p>
                        <p><span className="text-gray-500">Email:</span> <span className="font-medium">{formData.email}</span></p>
                        <p><span className="text-gray-500">Age:</span> <span className="font-medium">{formData.age} years</span></p>
                        <p><span className="text-gray-500">Gender:</span> <span className="font-medium capitalize">{formData.gender}</span></p>
                        {formData.insurance && <p><span className="text-gray-500">Insurance:</span> <span className="font-medium">{formData.insurance}</span></p>}
                      </div>
                    </div>

                    {/* Appointment Info */}
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-blue-600" />Appointment Details
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Department:</span> <span className="font-medium">{departments.find(d => d.id === formData.department)?.title}</span></p>
                        <p><span className="text-gray-500">Doctor:</span> <span className="font-medium">{formData.doctor || 'Any Available'}</span></p>
                        <p><span className="text-gray-500">Date:</span> <span className="font-medium">{formData.date}</span></p>
                        <p><span className="text-gray-500">Time:</span> <span className="font-medium">{formData.time}</span></p>
                        <p><span className="text-gray-500">Visit Type:</span> <span className="font-medium">{formData.visitType === 'first' ? 'First Visit' : 'Follow-up'}</span></p>
                      </div>
                      {formData.message && (
                        <div className="mt-3 pt-3 border-t border-blue-200">
                          <p className="text-sm"><span className="text-gray-500">Symptoms:</span> <span className="font-medium">{formData.message}</span></p>
                        </div>
                      )}
                    </div>

                    {/* Consultation Fee */}
                    {selectedDoctorInfo && (
                      <div className="bg-green-50 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <CreditCard className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-medium text-gray-900">Consultation Fee</span>
                        </div>
                        <span className="text-lg font-bold text-green-600">Rs. {selectedDoctorInfo.consultationFee}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between mt-8">
                    <Button type="button" onClick={() => setStep(2)} className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 rounded-lg">
                      Back
                    </Button>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Confirm Appointment
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
