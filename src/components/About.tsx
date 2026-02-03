import React from 'react';
import { Shield, Users, Award, Heart, CheckCircle, Target, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { number: '300+', label: 'Successful Kidney Transplants', icon: Award },
    { number: '10,000+', label: 'Urological Lives Transformed', icon: Users },
    { number: '300,000+', label: 'Life-Sustaining Dialysis Sessions', icon: Heart },
    { number: '20+', label: 'Years of Medical Excellence', icon: Shield },
  ];

  const values = [
    {
      icon: Brain,
      title: 'Unmatched Medical Expertise',
      description: 'Two decades of specialized experience in treating the most complex kidney and urological conditions. Our team\'s deep knowledge spans from simple kidney stones to intricate genetic kidney diseases.'
    },
    {
      icon: Shield,
      title: 'Cutting-Edge Technology',
      description: 'State-of-the-art diagnostic and treatment technologies that enable precise diagnosis and minimally invasive treatments for complex kidney and urological conditions.'
    },
    {
      icon: Target,
      title: 'Modern Infrastructure',
      description: 'Coastal Andhra Pradeshs largest dialysis center and comprehensive tertiary care facility, designed specifically for complex kidney and urological procedures.'
    },
    {
      icon: Users,
      title: 'Compassionate Care',
      description: 'Every patient receives personalized attention and emotional support throughout their journey, from initial diagnosis through complete recovery and long-term follow-up care.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100" itemScope itemType="https://schema.org/AboutPage">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" itemProp="name">
            Welcome to <span className="text-gold" style={{color: '#C9A227'}}>Vedanta</span> <span className="text-goldDark" style={{color: '#A98500'}}>Hospitals</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-goldDark mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed" itemProp="description">
            Vedanta Hospitals is a premier multispeciality hospital with a Centre of Excellence in Nephrology, Dialysis, Kidney Transplantation, Critical Care, Fast-Track Joint Replacement and Orthopaedics, Cardiology, Paediatrics and Neonatology with a blend of medical expertise, innovation and Compassionate Care.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold bg-gradient-to-r from-amber-900 to-yellow-800 bg-clip-text text-transparent" itemProp="foundingDate" content="2008">
              Leading Kidney Care Excellence Since 1995
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              Vedanta Hospitals was founded with a sacred commitment to protecting and preserving human life through the perfect fusion of advanced clinical expertise, revolutionary medical technology, and genuine compassionate care.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our 100-bed super-specialty facility serves as a comprehensive healthcare destination, housing Centers of Excellence across multiple disciplines: Nephrology and Kidney Transplantation, Urology, General Medicine, Emergency and Critical Care, Orthopedics with Fast-Track Joint Replacement, Advanced Laparoscopic Surgery, Cardiology, Neurology, Pulmonology, Diagnostic Radiology, and specialized Cosmetic Dental Surgery with Implantology services.
            </p>

            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-amber-200/30"
              >
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-800 font-medium">State-of-the-art dialysis center with 25+ machines</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-amber-200/30"
              >
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-800 font-medium">Expert multi-specialty healthcare hospital services with excellent patient outcomes</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-amber-200/30"
              >
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-800 font-medium">Advanced stone management with laser technology</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-amber-200/30"
              >
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-800 font-medium">24/7 nephrology emergency care and support</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 h-96 shadow-xl border border-amber-200/30">
              <img
                src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Hospital building"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
            
            {/* Floating Stats Cards */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-amber-200/30"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">10K+</div>
              <div className="text-sm text-gray-700 font-medium">Successful Surgeries</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="absolute -top-8 -right-8 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-amber-200/30"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">98%</div>
              <div className="text-sm text-gray-700 font-medium">Patient Satisfaction</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                scale: 1.05
              }}
              className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-200/30"
            >
              <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <stat.icon className="h-10 w-10 text-white" />
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-amber-900 to-yellow-800 bg-clip-text text-transparent mb-2">{stat.number}</div>
              <div className="text-gray-700 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold bg-gradient-to-r from-amber-900 to-yellow-800 bg-clip-text text-transparent text-center mb-12"
          >
            Our Core Values
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02
                }}
                className={`${index === 0 ? 'text-left' : 'text-center'} bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-200/30`}
              >
                <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-700 leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;