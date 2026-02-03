import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Welcome message that will be sent when the chat opens
const WELCOME_MESSAGE = `Welcome to *Vedanta Hospitals*! 🏥\n\n*How can we assist you today?*\n\nPlease reply with a number:\n1️⃣ *Book an Appointment*\n2️⃣ *Emergency Care*\n3️⃣ *General Inquiry*\n4️⃣ *Doctor Availability*\n\nFor immediate assistance, please call: *+91 91333 32744*`;

const WhatsAppAppointment: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const departments = [
    'General Physician & Geriatric Specialist',
    'Cardiology',
    'Neurology',
    'Orthopedic',
    'Pediatrics',
    'Gynecology',
    'Dermatology',
    'ENT',
    'Ophthalmology',
    'Dentistry'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppClick = () => {
    const whatsappNumber = '919133332744';
    const encodedMessage = encodeURIComponent(WELCOME_MESSAGE);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format the appointment message
    const appointmentMessage = `*🏥 VEDANTA HOSPITALS - APPOINTMENT REQUEST*\n\n` +
      `*👤 Patient Name:* ${formData.name}\n` +
      `*📱 Phone:* ${formData.phone}\n` +
      `*📧 Email:* ${formData.email || 'Not provided'}\n` +
      `*🏥 Department:* ${formData.department}\n` +
      `*📅 Preferred Date:* ${formData.preferredDate || 'Flexible'}\n` +
      `*⏰ Preferred Time:* ${formData.preferredTime || 'Flexible'}\n` +
      `*💬 Additional Message:* ${formData.message || 'None'}\n\n` +
      `_This appointment request was sent via Vedanta Hospitals website._`;

    // Encode the message for WhatsApp URL
    const encodedMessage = encodeURIComponent(appointmentMessage);
    const whatsappNumber = '919133332744';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp with the pre-filled message
    window.open(whatsappUrl, '_blank');
    
    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        department: 'General Physician & Geriatric Specialist',
        preferredDate: '',
        preferredTime: '',
        message: ''
      });
      setIsSubmitting(false);
      setIsOpen(false);
    }, 1000);
  };

  // Get tomorrow's date for the date input min attribute
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const renderContent = () => (
        <div className="p-6 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 p-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Chat with Vedanta Hospitals</h3>
          <p className="text-gray-600 mb-6">Click the button below to open WhatsApp and start your conversation with our team.</p>
          <p className="text-sm text-gray-500 mb-6">We'll guide you through booking appointments, answering questions, and more.</p>
            
            <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={minDate}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Additional Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Any specific requirements or notes..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345"/>
                      </svg>
                      Send via WhatsApp
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
      <div className="p-4">
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-4"
          >
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white p-2 shadow-md">
              <img 
                src={vedantaLogo} 
                alt="Vedanta Hospitals" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback if logo fails to load
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://via.placeholder.com/64/25D366/FFFFFF?text=VH';
                }}
              />
            </div>
            <h3 className="font-bold text-lg text-gray-800">Welcome to Vedanta Hospitals</h3>
            <p className="text-sm text-gray-600">How can we help you today?</p>
          </motion.div>
        )}

        {showOptions && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-2"
          >
            <button
              onClick={() => handleOptionSelect('book-appointment')}
              className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg flex items-center space-x-3 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">Book Appointment</div>
                <div className="text-xs text-gray-500">Schedule a visit with our specialists</div>
              </div>
            </button>

            <button
              onClick={() => handleOptionSelect('emergency')}
              className="w-full text-left p-3 bg-red-50 hover:bg-red-100 rounded-lg flex items-center space-x-3 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">Emergency Care</div>
                <div className="text-xs text-gray-500">Immediate medical assistance</div>
              </div>
            </button>

            <button
              onClick={() => handleOptionSelect('contact')}
              className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center space-x-3 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">Contact Us</div>
                <div className="text-xs text-gray-500">Get in touch with our team</div>
              </div>
            </button>
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-xl w-80 overflow-hidden mb-4"
        >
          {renderContent()}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345"/>
              </svg>
              <span>Open WhatsApp</span>
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-2 w-full text-center text-sm text-gray-500 hover:text-gray-700"
            >
              Maybe later
            </button>
          </div>
        </motion.div>
      )}

      {/* Floating Action Button */}
      <motion.button
        onClick={() => handleWhatsAppClick()}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200"
        aria-label="Chat with us on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345m-5.446 7.443h-.013a9.002 9.002 0 01-3.6-17.162c.33-.133.67-.247 1.015-.34a.5.5 0 01.373.055l2.432 1.11a.5.5 0 01.22.234l.96 1.923a.5.5 0 01-.082.546l-1.47 1.59a.5.5 0 00-.1.13c-.138.25-.2.362.14.67.28.252.6.554.88.753.315.23.64.223.92.01.26-.198 1.083-.95 1.61-1.429.14-.128.33-.19.52-.15.19.04.5.13.69.24.19.11.5.3.69.49.19.19.5.5.3.99-.2.49-1.16 1.4..." />
        </svg>
      </motion.button>
    </div>
  );
};

export default WhatsAppAppointment;
