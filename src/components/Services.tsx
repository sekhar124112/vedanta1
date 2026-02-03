import { Stethoscope, Activity, Bone, UserCheck, Heart, Baby, Shield, AlertTriangle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 'nephrology',
      icon: Stethoscope,
      title: 'Nephrology',
      description: 'Advanced kidney care including dialysis, transplants, CKD management, and stone treatment.',
      color: 'text-sky-700',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200'
    },
    {
      id: 'urology',
      icon: Activity,
      title: 'Urology',
      description: 'Minimally invasive urological procedures, stone management, and reconstructive surgeries.',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 'orthopedics',
      icon: Bone,
      title: 'Orthopedic',
      description: 'Comprehensive bone, joint and musculoskeletal care including trauma and joint replacement.',
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      id: 'general-medicine',
      icon: UserCheck,
      title: 'General Physician & Geriatric Specialist',
      description: 'Comprehensive primary care and specialized geriatric services for all ages, with a focus on preventive health and chronic disease management.',
      color: 'text-emerald-700',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      id: 'dental-care',
      icon: Heart,
      title: 'Periodontics & Cosmetic Dentistry',
      description: 'Specialized gum treatments and cosmetic dental procedures for optimal oral health and aesthetics.',
      color: 'text-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      id: 'pediatrics',
      icon: Baby,
      title: 'Pediatrics Excellence',
      description: 'Comprehensive healthcare for infants, children, and adolescents with specialized pediatric care.',
      color: 'text-pink-700',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200'
    },
    {
      id: 'obstetrics-gynecology',
      icon: Shield,
      title: 'Obstetrics & Gynecology',
      description: 'Comprehensive women\'s healthcare including prenatal care, gynecological surgeries, and reproductive health.',
      color: 'text-rose-700',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200'
    },
    {
      id: 'emergency',
      icon: AlertTriangle,
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response and critical care for life-threatening conditions.',
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      id: 'icu',
      icon: Zap,
      title: 'Intensive Care',
      description: 'Advanced critical care unit with life support systems and specialized monitoring for critically ill patients.',
      color: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50" itemScope itemType="https://schema.org/MedicalBusiness">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent mb-6" itemProp="name">
            Premier Kidney Care & Multi-Specialty Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed" itemProp="description">
            Leading nephrology and kidney care center with comprehensive multi-specialty support services for complete patient care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
              }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 group cursor-pointer"
              itemScope
              itemType="https://schema.org/MedicalSpecialty"
            >
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
              >
                <service.icon className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" itemProp="name">{service.title}</h3>
              <p className="text-gray-700 leading-relaxed text-sm" itemProp="description">{service.description}</p>
              <div className="mt-4">
                <Link to={`/services/${service.id}`}>
                  <motion.span 
                    whileHover={{ x: 5 }}
                    className="text-blue-600 hover:text-purple-600 font-medium text-sm transition-colors flex items-center group"
                  >
                    Learn More →
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;