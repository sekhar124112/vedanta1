import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    {
      id: 'appointment',
      emoji: '📅',
      label: 'Book Appointment',
      message: 'I would like to book an appointment.'
    },
    {
      id: 'emergency',
      emoji: '🚑',
      label: 'Emergency Care',
      message: 'I need emergency medical assistance.'
    },
    {
      id: 'inquiry',
      emoji: '❓',
      label: 'General Inquiry',
      message: 'I have a general question.'
    },
    {
      id: 'availability',
      emoji: '👨‍⚕️',
      label: 'Doctor Availability',
      message: 'I would like to check doctor availability.'
    }
  ];

  const handleMenuItemClick = (item: typeof menuItems[0]) => {
    const name = prompt(`For ${item.label}, please enter your name:`);
    if (!name) return;
    
    const phone = prompt('Please enter your phone number:');
    if (!phone) return;
    
    let additionalInfo = '';
    if (item.id === 'appointment' || item.id === 'availability') {
      const date = prompt('Preferred date (DD/MM/YYYY):');
      if (date) additionalInfo = `%0APreferred Date: ${date}`;
    }
    
    const message = `*${item.label}*%0A` +
      `Name: ${name}%0A` +
      `Phone: ${phone}${additionalInfo}%0A%0A` +
      `${item.message}`;
    
    window.open(`https://wa.me/919133332744?text=${message}`, '_blank');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-xl w-64 overflow-hidden mb-3"
          >
            <div className="p-4 bg-green-500 text-white">
              <h3 className="font-medium">How can we help you?</h3>
              <p className="text-xs opacity-90">Choose an option below</p>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors"
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleMenu}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${isMenuOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white rounded-full p-4 shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200`}
        aria-label="Chat with us on WhatsApp"
      >
        {isMenuOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345"/>
          </svg>
        )}
      </motion.button>
      
      {!isMenuOpen && isHovered && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-0 mb-2 w-48 bg-white text-gray-800 text-sm rounded shadow-lg p-2 whitespace-nowrap"
          style={{ bottom: '100%', right: '0' }}
        >
          Chat with us on WhatsApp
        </motion.div>
      )}
    </div>
  );
};

export default WhatsAppButton;
