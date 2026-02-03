import React from "react";

const WHATSAPP_INTL_NUMBER = "919133332744"; // Vedanta Hospital's WhatsApp number (with country code, no '+')

export const WhatsAppFloatButton: React.FC = () => {
  const welcomeMessage = `Welcome to *Vedanta Hospitals*! 🏥\n\n*How can we assist you today?*\n\nPlease select an option:\n1️⃣ *Book an Appointment*\n2️⃣ Emergency Care\n3️⃣ General Inquiry\n4️⃣ Doctor Availability\n\nFor immediate assistance, please call: *+91 91333 32744*`;
  
  const href = `https://wa.me/${WHATSAPP_INTL_NUMBER}?text=${encodeURIComponent(welcomeMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white rounded-full px-5 py-3 shadow-lg font-semibold hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-green-300 flex items-center gap-2 animate-bounce"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.349.222-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.136-.133.296-.345.445-.523.146-.181.194-.297.297-.495.1-.21.049-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.2 0-.523.074-.796.358-.272.3-1.045 1.021-1.045 2.491s1.07 2.89 1.219 3.089c.149.201 2.101 3.203 5.1 4.487.7.306 1.24.489 1.662.625.712.227 1.36.195 1.87.118.57-.085 1.757-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.345m-5.446 7.443h-.013a9.002 9.002 0 01-3.6-17.162c.33-.133.67-.247 1.015-.34a.5.5 0 01.373.055l2.432 1.11a.5.5 0 01.22.234l.96 1.923a.5.5 0 01-.082.546l-1.47 1.59a.5.5 0 00-.1.13c-.138.25-.2.362.14.67.28.252.6.554.88.753.315.23.64.223.92.01.26-.198 1.083-.95 1.61-1.429.14-.128.33-.19.52-.15.19.04.5.13.69.24.19.11.5.3.69.49.19.19.5.5.3.99-.2.49-1.16 1.47-1.25 1.58-.09.11-.17.15-.29.04-.12-.11-.5-.4-1.01-.8-.28-.22-.58-.23-.78-.15-.2.08-.37.12-.36.23.03.27.41.78.47.84.06.07.09.18.06.29-.03.11-.1.21-.19.3-.18.19-.35.35-.16.68.2.32.69 1.21 1.5 2.05 1.1 1.15 2.18 1.67 2.48 1.86.3.2.5.17.68-.03.18-.19.75-.9.95-1.22.2-.31.4-.27.68-.15.28.12 1.75.85 2.01 1.01.26.15.43.24.5.37.07.13.06.73-.02 1.13-.08.4-.08.41-.54.68z"/>
      </svg>
      Book Appointment
    </a>
  );
};

export default WhatsAppFloatButton;
