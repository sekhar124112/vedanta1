import React, { useState } from 'react';
// Remove unused import
import { Activity, Users, Award, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UrologyPage: React.FC = () => {
  const [expandedProcedure, setExpandedProcedure] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'surgical'>('general');

  const serviceData = {
    urology: {
      title: 'Urology Care',
      icon: Activity,
      description: 'Comprehensive urological care with minimally invasive techniques for all urinary tract and male reproductive system disorders.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      procedures: {
        general: [
          'Prostate Health & BPH Management',
          'Urinary Tract Infections',
          'Kidney Stone Management',
          'Male Infertility',
          'Erectile Dysfunction',
          'Urinary Incontinence'
        ],
        surgical: [
          'Laser Prostate Surgery (Holep/Thulep)',
          'PCNL for Large Kidney Stones',
          'Ureteroscopy (URS) & RIRS',
          'Laparoscopic Urology',
          'Robotic Urological Surgeries',
          'Reconstructive Urology'
        ]
      },
      doctors: 2,
      successRate: '98%',
      waitTime: '1-3 days',
      overview: 'Our Urology department provides advanced, compassionate care for all urological conditions. We specialize in minimally invasive and robotic-assisted procedures that offer faster recovery times and better outcomes for our patients.',
      features: [
        'Advanced Laser & Robotic Surgery Center',
        'Comprehensive Stone Clinic with Latest Lithotripsy Technology',
        'Specialized Men\'s Health Services',
        'Pediatric Urology Expertise',
        'Female Urology & Incontinence Center',
        'Uro-Oncology Program with Multidisciplinary Care',
        'State-of-the-art Diagnostic Facilities'
      ]
    }
  };

  const service = serviceData.urology as {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    color: string;
    bgColor: string;
    borderColor: string;
    procedures: {
      general: string[];
      surgical: string[];
    };
    doctors: number;
    successRate: string;
    waitTime: string;
    overview: string;
    features: string[];
  };

  // Procedure descriptions for expandable content
  const procedureDescriptions: { [key: string]: string } = {
    'Prostate Health & BPH Management': 'Comprehensive evaluation and treatment of benign prostatic hyperplasia (BPH) using the latest medical and surgical therapies.',
    'Urinary Tract Infections': 'Expert diagnosis and management of recurrent and complicated UTIs with personalized treatment plans.',
    'Kidney Stone Management': 'Complete care for kidney stones including medical expulsive therapy, ESWL, and minimally invasive procedures.',
    'Male Infertility': 'Advanced evaluation and treatment options for male factor infertility, including microsurgical techniques.',
    'Erectile Dysfunction': 'Comprehensive management of ED using the latest medical, mechanical, and surgical treatments.',
    'Urinary Incontinence': 'Specialized care for urinary leakage with both conservative and surgical treatment options.',
    'Laser Prostate Surgery (Holep/Thulep)': 'Minimally invasive laser treatment for enlarged prostate with faster recovery and fewer complications.',
    'PCNL for Large Kidney Stones': 'Percutaneous nephrolithotomy for large or complex kidney stones using advanced techniques.',
    'Ureteroscopy (URS) & RIRS': 'Minimally invasive procedures for treating stones and other conditions in the urinary tract.',
    'Laparoscopic Urology': 'Keyhole surgeries for various urological conditions with minimal scarring and faster recovery.',
    'Robotic Urological Surgeries': 'Precision surgery using the da Vinci robotic system for complex urological procedures.',
    'Reconstructive Urology': 'Advanced surgical techniques to restore urinary and reproductive function.'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className={`bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 md:py-24`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/services" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                <p className="text-gray-600 mb-6">{service.overview}</p>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className={`h-5 w-5 ${service.color} mt-0.5 mr-2 flex-shrink-0`} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Procedures Section */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Procedures & Treatments</h2>
                  <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                    <button
                      onClick={() => setActiveTab('general')}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        activeTab === 'general' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      General Urology
                    </button>
                    <button
                      onClick={() => setActiveTab('surgical')}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        activeTab === 'surgical' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Surgical Procedures
                    </button>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {service.procedures[activeTab as keyof typeof service.procedures].map((procedure: string, index: number) => (
                    <div key={index} className="space-y-2">
                      <div
                        className="flex items-start p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                        onClick={() => setExpandedProcedure(expandedProcedure === procedure ? null : procedure)}
                      >
                        <div className={`${service.bgColor} p-2 rounded-md mr-3`}>
                          <service.icon className={`h-5 w-5 ${service.color}`} />
                        </div>
                        <div className="flex-1">
                          <span className="text-gray-700 font-medium">{procedure}</span>
                        </div>
                        <div className="ml-2">
                          {expandedProcedure === procedure ? (
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          )}
                        </div>
                      </div>
                      {expandedProcedure === procedure && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-3 pb-3"
                        >
                          <div className={`${service.bgColor} bg-opacity-10 p-3 rounded-lg border ${service.borderColor}`}>
                            <p className="text-sm text-gray-600">
                              {procedureDescriptions[procedure] || 'Specialized urological care using the latest minimally invasive techniques and evidence-based treatments to ensure optimal outcomes and faster recovery.'}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Stats & CTA */}
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="sticky top-8 space-y-6"
              >
                <div className={`${service.bgColor} rounded-2xl p-6 border ${service.borderColor}`}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Highlights</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="p-2 rounded-lg bg-white mr-4">
                        <Users className={`h-5 w-5 ${service.color}`} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Expert Doctors</p>
                        <p className="font-semibold text-gray-900">{service.doctors}+ Specialists</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="p-2 rounded-lg bg-white mr-4">
                        <Award className={`h-5 w-5 ${service.color}`} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Success Rate</p>
                        <p className="font-semibold text-gray-900">{service.successRate}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="p-2 rounded-lg bg-white mr-4">
                        <svg className={`h-5 w-5 ${service.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Average Wait Time</p>
                        <p className="font-semibold text-gray-900">{service.waitTime}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Link
                      to="/appointment"
                      className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      Book Appointment
                    </Link>
                    
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">
                        Have questions?{' '}
                        <a href="tel:+919133332744" className="font-medium text-blue-600 hover:text-blue-500">
                          Call us now
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`flex items-center justify-center h-6 w-6 rounded-full ${service.bgColor}`}>
                          <CheckCircle className={`h-4 w-4 ${service.color}`} />
                        </div>
                      </div>
                      <p className="ml-3 text-sm text-gray-700">Board-certified urologists with extensive experience</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`flex items-center justify-center h-6 w-6 rounded-full ${service.bgColor}`}>
                          <CheckCircle className={`h-4 w-4 ${service.color}`} />
                        </div>
                      </div>
                      <p className="ml-3 text-sm text-gray-700">Minimally invasive and robotic surgical options</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`flex items-center justify-center h-6 w-6 rounded-full ${service.bgColor}`}>
                          <CheckCircle className={`h-4 w-4 ${service.color}`} />
                        </div>
                      </div>
                      <p className="ml-3 text-sm text-gray-700">Personalized treatment plans for each patient</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`flex items-center justify-center h-6 w-6 rounded-full ${service.bgColor}`}>
                          <CheckCircle className={`h-4 w-4 ${service.color}`} />
                        </div>
                      </div>
                      <p className="ml-3 text-sm text-gray-700">Comprehensive follow-up care and support</p>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrologyPage;
