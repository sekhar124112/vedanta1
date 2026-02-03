import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQsPage = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs: FAQItem[] = [
    {
      question: 'What are your visiting hours?',
      answer: 'Our general visiting hours are from 10:00 AM to 8:00 PM. However, ICU visiting hours may vary. Please check with the nursing station for specific timings.'
    },
    {
      question: 'How do I book an appointment?',
      answer: 'You can book an appointment by calling our helpline at +91-809-959-9100, through our website, or by visiting the hospital in person. Online booking is also available through our patient portal.'
    },
    {
      question: 'What insurance plans do you accept?',
      answer: 'We accept most major insurance providers. Please contact our billing department at +91-809-959-9101 or email billing@vedantahospitals.in for specific information about your insurance coverage.'
    },
    {
      question: 'What should I bring for my hospital stay?',
      answer: 'Please bring your ID proof, insurance card, any relevant medical reports, current medications, and personal items like toiletries and comfortable clothing. A complete list will be provided when you schedule your admission.'
    },
    {
      question: 'Do you provide emergency services?',
      answer: 'Yes, our emergency department is open 24/7 with a team of experienced healthcare professionals ready to handle all medical emergencies.'
    },
    {
      question: 'How can I access my medical records?',
      answer: 'You can request your medical records by visiting our medical records department with a valid ID. For online access, you can register on our patient portal.'
    },
    {
      question: 'Do you have parking facilities?',
      answer: 'Yes, we provide ample parking space for patients and visitors. Valet parking is also available for a nominal fee.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-extrabold text-gray-800 sm:text-4xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our hospital services, appointments, and more.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 shadow-md mb-4 transition-all duration-200 hover:shadow-lg"
            >
              <button
                className={`w-full px-6 py-4 text-left focus:outline-none flex justify-between items-center transition-all duration-200 ${activeIndex === index ? 'bg-teal-50/50 text-teal-800' : 'text-gray-700 hover:bg-teal-50/30'}`}
                onClick={() => toggleAccordion(index)}
              >
                <span className="text-lg font-medium text-gray-900">{faq.question}</span>
                {activeIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4 text-gray-600"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-teal-50 rounded-xl p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Still have questions?</h3>
          <p className="text-gray-600 mb-4">
            Our team is here to help. Contact us for more information.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
            <a
              href="tel:+918099599100"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Call Us Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Contact Form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQsPage;
