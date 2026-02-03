import React, { useState } from 'react';
import { Heart, Bone, Activity, UserCheck, Stethoscope, ArrowRight, Users, Award, Baby, Shield, AlertTriangle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  console.log('ServicesPage component rendered');
  const [activeService, setActiveService] = useState<number>(0);
  const headerRef = React.useRef<HTMLDivElement>(null);

  const handleServiceClick = (index: number) => {
    setActiveService(index);
    // Scroll to the header when a service is clicked
    headerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      id: 'nephrology',
      icon: Stethoscope,
      title: 'Nephrology Excellence',
      description: 'Comprehensive kidney care including CKD evaluation, management and follow-up.',
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200',
      procedures: ['Kidney Transplantation Program', 'Chronic Kidney Disease Management', 'Acute Kidney Injury Treatment', 'Autoimmune Kidney Diseases', 'Genetic Kidney Disorders', 'Pediatric Nephrology'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: '1-2 days'
    },
    {
      id: 'urology',
      icon: Activity,
      title: 'Urology',
      description: 'Endourology, laparoscopic urology and reconstructive procedures for urinary tract conditions.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      procedures: ['URS/RIRS', 'PCNL', 'TURP', 'Urethroplasty'],
      doctors: 5,
      successRate: 'High Success',
      waitTime: '2-3 days'
    },
    {
      id: 'orthopedics',
      icon: Bone,
      title: 'Orthopedics',
      description: 'Comprehensive bone, joint and musculoskeletal care including trauma and joint replacement.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      procedures: ['Joint Replacement', 'Arthroscopy', 'Fracture Fixation', 'Sports Medicine'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: '3-5 days'
    },
    {
      id: 'general-medicine',
      icon: UserCheck,
      title: 'General Physician & Geriatric Specialist',
      description: 'Comprehensive primary care and specialized geriatric services for all ages, with a focus on preventive health and chronic disease management.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      procedures: ['Preventive Health', 'Diabetes Care', 'Hypertension Clinic', 'Infection Management'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Same day'
    },
    {
      id: 'dental-care',
      icon: Heart,
      title: 'Periodontics & Cosmetic Dentistry',
      description: 'Specialized gum treatments and cosmetic dental procedures for a healthier, more beautiful smile.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      procedures: ['Scaling & Polishing', 'Fillings', 'Root Canal', 'Crowns & Bridges'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: '1-3 days'
    },
    {
      id: 'pediatrics',
      icon: Baby,
      title: 'Pediatrics Excellence',
      description: 'Comprehensive healthcare for infants, children, and adolescents with specialized pediatric care.',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      procedures: ['Well Child Check-ups', 'Vaccinations', 'Growth Monitoring', 'Pediatric Emergencies', 'Developmental Assessments', 'Pediatric Surgery'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Same day'
    },
    {
      id: 'obstetrics-gynecology',
      icon: Shield,
      title: 'Obstetrics & Gynecology',
      description: 'Comprehensive women\'s healthcare including prenatal care, gynecological surgeries, and reproductive health.',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      procedures: ['Prenatal Care', 'Normal Delivery', 'Cesarean Section', 'Gynecological Surgery', 'Infertility Treatment', 'Menopause Management'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: '1-2 days'
    },
    {
      id: 'emergency',
      icon: AlertTriangle,
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response and critical care for life-threatening conditions.',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      procedures: ['Trauma Care', 'Cardiac Emergencies', 'Stroke Management', 'Respiratory Distress', 'Accident Care', 'Emergency Surgery'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Immediate'
    },
    {
      id: 'icu',
      icon: Zap,
      title: 'Intensive Care',
      description: 'Advanced critical care unit with life support systems and specialized monitoring for critically ill patients.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      procedures: ['Mechanical Ventilation', 'Hemodynamic Monitoring', 'Critical Care Nursing', 'Post-Operative Care', 'Organ Support', 'Emergency Interventions'],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Immediate'
    }
  ];

  const emergencyServices = [
    { title: '24/7 Emergency Room', description: 'Round-the-clock emergency medical care' },
    { title: 'Trauma Center', description: 'Level 1 trauma care facility' },
    { title: 'Cardiac Emergency', description: 'Immediate cardiac intervention services' },
    { title: 'Stroke Unit', description: 'Specialized stroke treatment and rehabilitation' }
  ];

  // Debug log services data
  console.log('Services data:', services);
  
  // Ensure we have services before rendering
  if (!services || !services.length) {
    console.error('No services data available');
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Services Not Available</h2>
          <p className="text-gray-600">We're having trouble loading our services. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Hero Section */}
      <style dangerouslySetInnerHTML={{
        __html: `
          body { margin: 0; padding: 0; }
          #root { min-height: 100vh; }
        `
      }} />
      <section ref={headerRef} className="bg-gradient-to-br from-sky-200 to-emerald-200 py-20">
        <div className="container mx-auto px-3">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl mb-3 text-center">
              Comprehensive Care Across All Complexities
            </h1>
            <p className="text-base text-gray-600 text-center max-w-3xl mx-auto mb-12">
              From routine procedures to the most challenging cases, our expertise covers the entire spectrum of kidney and urological conditions with precision and compassion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Services List */}
            <div className="space-y-6">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    activeService === index
                      ? `${service.borderColor} ${service.bgColor} shadow-lg`
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                  }`}
                  onClick={() => handleServiceClick(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`${service.bgColor} p-3 rounded-lg`}>
                      <service.icon className={`h-6 w-6 ${service.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <Users className="h-4 w-4 mx-auto mb-1 text-gray-500" />
                          <div className="font-medium">{service.doctors} Doctors</div>
                        </div>
                        <div className="text-center">
                          <Award className="h-4 w-4 mx-auto mb-1 text-gray-500" />
                          <div className="font-medium">{service.successRate}</div>
                        </div>
                      </div>
                    </div>
                    <Link
                      to={`/services/${service.id}`}
                      className={`${service.color} hover:underline font-medium flex items-center space-x-1`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Service Details */}
            <div className="sticky top-8">
              <motion.div 
                key={activeService}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${services[activeService].bgColor} rounded-2xl p-8 border ${services[activeService].borderColor}`}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-white p-4 rounded-full shadow-lg">
                    {React.createElement(services[activeService].icon, {
                      className: `h-8 w-8 ${services[activeService].color}`
                    })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{services[activeService].title}</h3>
                    <p className="text-gray-600">Department Overview</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Procedures</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {services[activeService].procedures.map((procedure, index) => (
                        <div key={index} className="bg-white/70 rounded-lg p-3 text-sm font-medium">
                          {procedure}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Link
                      to={`/services/${services[activeService].id}`}
                      className="flex-1 bg-white text-gray-900 px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 font-medium text-center"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/appointment"
                      className={`flex-1 bg-gradient-to-r from-sky-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 font-medium text-center`}
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-20 bg-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">Emergency Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyServices.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <Stethoscope className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-red-600 text-white rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">24/7 Emergency Helpline</h3>
              <p className="text-xl font-semibold mb-4">+91-XXX-XXX-XXXX</p>
              <p className="opacity-90">For life-threatening emergencies, call immediately or visit our emergency department.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;