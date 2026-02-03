import React from 'react';
import { useParams } from 'react-router-dom';
import { Bone, Activity, Users, Award, Clock, CheckCircle, ArrowLeft, Shield, HeartPulse, Stethoscope, Scissors, Thermometer, Phone, MapPin, Mail, Calendar, Clock as ClockIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const OrthopedicPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();

  const serviceData = {
    orthopedic: {
      title: 'Orthopedic Excellence',
      icon: Bone,
      description: 'Advanced orthopedic care with specialized expertise in joint replacements, sports medicine, and spine procedures using cutting-edge technology.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      procedures: [
        'Total Knee & Hip Replacement',
        'Arthroscopic ACL/PCL Reconstruction',
        'Minimally Invasive Spine Surgery',
        'Shoulder & Elbow Procedures',
        'Hand & Wrist Surgery',
        'Pediatric Orthopedics',
        'Complex Fracture Management',
        'Joint Preservation & Cartilage Restoration'
      ],
      doctors: 4,
      successRate: '98.5%',
      waitTime: '2-4 days',
      overview: 'Our Center for Orthopedic Excellence combines world-class surgical expertise with the latest advancements in joint preservation, sports medicine, and spine care. We specialize in personalized treatment plans that help patients regain mobility and return to their active lifestyles.',
      features: [
        'Robotic-Arm Assisted Joint Replacement',
        'Computer-Navigated Spine Surgery',
        'Sports Medicine & Performance Center',
        'Comprehensive Pain Management',
        'Physical Therapy & Rehabilitation'
    }
  };

  const service = serviceData[serviceId as keyof typeof serviceData];

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-blue-600 hover:underline flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = service.icon;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link to="/services" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Services
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12"
        >
          <div className="md:flex">
            <div className="md:w-1/3 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200">
              <div className={`w-20 h-20 rounded-full ${service.bgColor} flex items-center justify-center mb-6`}>
                <IconComponent className={`w-10 h-10 ${service.color}`} />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{service.title}</h1>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="w-full space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Doctors</span>
                  </div>
                  <span className="font-medium">{service.doctors}+ Specialists</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Success Rate</span>
                  </div>
                  <span className="font-medium">{service.successRate}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Avg. Wait Time</span>
                  </div>
                  <span className="font-medium">{service.waitTime}</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-2/3 p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                <p className="text-gray-600 mb-6">{service.overview}</p>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className={`w-5 h-5 ${service.color} mt-0.5 mr-2 flex-shrink-0`} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Procedures & Treatments</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.procedures.map((procedure, index) => (
                    <div key={index} className={`flex items-center p-3 rounded-lg border ${service.borderColor} ${service.bgColor} hover:shadow-md transition-shadow`}>
                      <Activity className={`w-5 h-5 ${service.color} mr-3`} />
                      <span className="font-medium text-gray-800">{procedure}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className="text-center mt-12">
          <Link 
            to="/appointment"
            className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white ${service.color.replace('text-', 'bg-').replace('-600', '-600')} hover:opacity-90`}
          >
            Book an Appointment
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            Or call us at <a href="tel:+919133332744" className="text-blue-600 hover:underline">+91 91333 32744</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrthopedicPage;
