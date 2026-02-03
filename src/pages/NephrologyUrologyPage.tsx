import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Stethoscope, Activity, Users, Award, CheckCircle, ArrowLeft, Bone, UserCheck, Smile, Baby, Shield, AlertTriangle, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NephrologyUrologyPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const [expandedProcedure, setExpandedProcedure] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'nephrology' | 'dialysis'>('nephrology');

  // Helper function to check if service has tabbed procedures
  const hasTabbedProcedures = (service: any) => {
    return service && typeof service.procedures === 'object' && !Array.isArray(service.procedures);
  };

  // Helper function to get procedures array
  const getProcedures = (service: any) => {
    if (!service || !service.procedures) return [];
    if (Array.isArray(service.procedures)) {
      return service.procedures;
    }
    return service.procedures[activeTab] || [];
  };

  const serviceData = {
    nephrology: {
      title: 'Nephrology Excellence',
      icon: Stethoscope,
      description: 'Specialized care for lupus nephritis, vasculitis, and other autoimmune conditions affecting kidney function with targeted immunotherapy.',
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200',
      procedures: {
        nephrology: [
          'Kidney Transplantation Program',
          'Chronic Kidney Disease Management',
          'Acute Kidney Injury Treatment',
          'Autoimmune Kidney Diseases',
          'Genetic Kidney Disorders',
          'Pediatric Nephrology'
        ],
        dialysis: [
          'Hemodialysis',
          'Peritoneal Dialysis',
          'Home Hemodialysis',
          'Nocturnal Dialysis',
          'Pediatric Dialysis',
          'Dialysis Access Management'
        ]
      },
      doctors: 1,
      successRate: 'High',
      waitTime: '1-2 days',
      overview: 'Our Nephrology department is equipped with cutting-edge technology to provide comprehensive care for all kidney-related conditions. Our team of experienced nephrologists specializes in managing complex renal disorders with personalized treatment plans.',
      features: [
        '✓ 300+ Successful Kidney Transplants with High Success Rates',
        '✓ 24/7 Emergency Dialysis Services & Critical Care Support',
        '✓ Advanced Hemodialysis & Peritoneal Dialysis Options',
        '✓ Specialized Pediatric Nephrology Care',
        '✓ Comprehensive Home & Nocturnal Dialysis Programs',
        '✓ Expert Management of Complex Kidney Disorders',
        '✓ State-of-the-art Diagnostics & Treatment Planning'
      ]
    },
    urology: {
      title: 'Urology Care',
      icon: Activity,
      description: 'Advanced urological care with minimally invasive techniques for all urinary tract and male reproductive system disorders.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      procedures: [
        'Ureteroscopy (URS) & RIRS',
        'Percutaneous Nephrolithotomy (PCNL)',
        'Transurethral Resection of Prostate (TURP)',
        'Urethroplasty',
        'Laser Prostate Surgery',
        'Pediatric Urology',
        'Urological Cancer Treatment',
        'Urinary Incontinence Treatment'
      ],
      doctors: 2,
      successRate: 'High',
      overview: 'Our Urology department specializes in the diagnosis and treatment of urinary tract and male reproductive system disorders. We offer minimally invasive and robotic-assisted surgeries for faster recovery and better outcomes.',
      features: [
        'Robotic & Laparoscopic Urology',
        'Stone Management',
        'Laser Prostate Surgery',
        'Uro-Oncology (Bladder/Prostate/Kidney Cancer)',
        'Female Urology & Incontinence',
        'Andrology & Male Infertility',
        'Pediatric Urology',
        'Reconstructive Urology',
        'Endourology & Stone Management'
      ]
    },
    orthopedics: {
      title: 'Orthopedic Excellence',
      icon: Bone,
      description: 'Comprehensive orthopedic care including joint replacements, sports medicine, and spine care with advanced surgical techniques.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      procedures: [
        'Fast-Track Knee Replacement',
        'Computer-Navigated Joint Replacement',
        'Minimally Invasive Hip Replacement',
        'Partial Knee Replacement',
        'Complex Primary Joint Replacement',
        'Revision Joint Replacement',
        'Arthroscopic Knee Surgery',
        'ACL Reconstruction',
        'Meniscus Repair & Cartilage Restoration',
        'Shoulder Replacement & Rotator Cuff Repair',
        'Joint Preservation Techniques',
        'Fracture Management',
        'Sports Injury Treatment',
        'Knee & Hip Arthritis Management',
        'Joint Injection Therapies'
      ],
      doctors: 1,
      successRate: 'High',
      waitTime: '1-2 weeks',
      overview: 'Our Orthopedic department is a center of excellence for musculoskeletal care, offering advanced surgical and non-surgical treatments. With expertise in joint replacement, sports medicine, and spine care, we provide personalized treatment plans using the latest technology and minimally invasive techniques for faster recovery.',
      features: [
        'Fast-Track Joint Replacement Surgery with Same-Day Mobilization',
        'Computer-Navigated & Minimally Invasive Procedures',
        'Comprehensive Pain Management & Rapid Recovery',
        'Advanced 3D Imaging & Custom Implant Solutions',
        'Dedicated Joint Replacement & Rehabilitation Unit',
        'Bloodless Surgery & Minimal Scarring Techniques',
        'Personalized Post-Operative Care Programs'
      ]
    },
    'general-medicine': {
      title: 'General Physician & Geriatric Specialist',
      icon: UserCheck,
      description: 'Comprehensive primary care and specialized geriatric services for all ages, with a focus on preventive health and chronic disease management.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      procedures: [
        'Preventive Health',
        'Diabetes Care',
        'Hypertension Clinic',
        'Infection Management',
        'Chronic Disease Management',
        'Health Screenings',
        'Vaccination Programs',
        'Geriatric Assessment'
      ],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Same day',
      overview: 'Our General Medicine department provides comprehensive primary healthcare services for patients of all ages. Our experienced physicians offer preventive care, chronic disease management, and specialized geriatric services with a focus on holistic patient care and wellness.',
      features: [
        'Comprehensive Health Check-ups',
        'Chronic Disease Management',
        'Preventive Care Programs',
        'Geriatric Specialist Care',
        'Vaccination & Immunization',
        'Health Education & Counseling'
      ]
    },
    'dental-care': {
      title: 'Periodontics & Cosmetic Dentistry',
      icon: Smile,
      description: 'Specialized gum treatments and cosmetic dental procedures for a healthier, more beautiful smile.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      procedures: [
        'Scaling & Polishing',
        'Fillings',
        'Root Canal Treatment',
        'Crowns & Bridges',
        'Dental Implants',
        'Teeth Whitening',
        'Veneers & Laminates',
        'Orthodontic Treatment',
        'Periodontal Surgery',
        'Cosmetic Dentistry'
      ],
      doctors: 1,
      successRate: 'High Success',
      overview: 'Our Dental Care department offers comprehensive oral healthcare services ranging from routine dental care to advanced cosmetic and periodontal treatments. Our experienced dental specialists provide personalized care using state-of-the-art technology for optimal oral health and beautiful smiles.',
      features: [
        'Advanced Periodontal Treatments',
        'Cosmetic Dental Procedures',
        'Dental Implants & Prosthetics',
        'Orthodontic Corrections',
        'Preventive Dental Care',
        'Digital Smile Design'
      ]
    },
    pediatrics: {
      title: 'Pediatrics Excellence',
      icon: Baby,
      description: 'Comprehensive healthcare for infants, children, and adolescents with specialized pediatric care.',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      procedures: [
        'Well Child Check-ups',
        'Vaccinations',
        'Growth Monitoring',
        'Pediatric Emergencies',
        'Developmental Assessments',
        'Pediatric Surgery',
        'Neonatal Care',
        'Pediatric Cardiology',
        'Child Psychology',
        'Adolescent Medicine'
      ],
      doctors: 1,
      successRate: 'High Success',
      waitTime: 'Same day',
      overview: 'Our Pediatrics department provides comprehensive healthcare services for children from birth through adolescence. Our board-certified pediatricians offer preventive care, routine check-ups, immunizations, and specialized treatment for acute and chronic childhood conditions in a child-friendly environment.',
      features: [
        '24/7 Pediatric Emergency Care',
        'Neonatal Intensive Care Unit (NICU)',
        'Pediatric Surgery & Cardiology',
        'Growth & Development Monitoring',
        'Vaccination Programs',
        'Child Psychology Services'
      ]
    },
    'obstetrics-gynecology': {
      title: 'Obstetrics & Gynecology',
      icon: Shield,
      description: 'Comprehensive women\'s healthcare including prenatal care, gynecological surgeries, and reproductive health.',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      procedures: [
        'Prenatal Care',
        'Normal Delivery',
        'Cesarean Section',
        'Gynecological Surgery',
        'Infertility Treatment',
        'Menopause Management',
        'Family Planning',
        'Cancer Screening',
        'Pelvic Floor Disorders',
        'Adolescent Gynecology'
      ],
      doctors: 1,
      successRate: 'High Success',
      waitTime: '1-2 days',
      overview: 'Our Obstetrics & Gynecology department provides comprehensive healthcare for women of all ages, from adolescence through menopause and beyond. Our experienced gynecologists and obstetricians offer personalized care for routine check-ups, prenatal care, gynecological surgeries, and reproductive health concerns.',
      features: [
        'Advanced Maternity Care',
        'Minimally Invasive Gynecological Surgery',
        'Fertility & Reproductive Medicine',
        'Menopause Management',
        'Cancer Screening & Prevention',
        'Adolescent Health Services'
      ]
    },
    emergency: {
      title: 'Emergency Care',
      icon: AlertTriangle,
      description: '24/7 emergency medical services with rapid response and critical care for life-threatening conditions.',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      procedures: [
        'Trauma Care',
        'Cardiac Emergencies',
        'Stroke Management',
        'Respiratory Distress',
        'Accident Care',
        'Emergency Surgery',
        'Poisoning Treatment',
        'Burn Care',
        'Fracture Stabilization',
        'Critical Interventions'
      ],
      overview: 'Our Emergency Care department operates 24/7 with a dedicated team of emergency medicine specialists, nurses, and support staff. We provide immediate assessment, stabilization, and treatment for all types of medical emergencies, from trauma and cardiac events to respiratory distress and accident injuries.',
      features: [
        '24/7 Emergency Room Services',
        'Level 1 Trauma Center',
        'Cardiac Emergency Response',
        'Stroke Thrombolysis',
        'Advanced Life Support',
        'Emergency Surgery Capabilities'
      ]
    },
    icu: {
      title: 'Intensive Care',
      icon: Zap,
      description: 'Advanced critical care unit with life support systems and specialized monitoring for critically ill patients.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      procedures: [
        'Mechanical Ventilation',
        'Hemodynamic Monitoring',
        'Critical Care Nursing',
        'Post-Operative Care',
        'Organ Support',
        'Emergency Interventions',
        'Invasive Monitoring',
        'Life Support Systems',
        'Sepsis Management',
        'Multi-Organ Failure Treatment'
      ],
      overview: 'Our Intensive Care Unit (ICU) provides specialized medical and nursing care for critically ill patients requiring advanced monitoring and life support. Our multidisciplinary team delivers comprehensive critical care with state-of-the-art equipment and evidence-based protocols.',
      features: [
        'Advanced Monitoring Systems',
        'Mechanical Ventilation',
        'Hemodynamic Support',
        '24/7 Intensivist Coverage',
        'Multi-Disciplinary Rounds',
        'Advanced Life Support Equipment'
      ]
    }
  };

  const service = serviceData[serviceId as keyof typeof serviceData] as any;

  // Procedure descriptions for expandable content
  const procedureDescriptions: { [key: string]: string } = {
    'Fast-Track Knee Replacement': 'Our Fast-Track Knee Replacement program enables patients to walk within hours after surgery, with most patients discharged within 1-2 days. This advanced protocol combines minimally invasive techniques, precision implant placement, and comprehensive pain management for a quicker, more comfortable recovery.',
    'Computer-Navigated Joint Replacement': 'Computer-assisted surgery for unparalleled precision in joint alignment and implant positioning, leading to better long-term outcomes and more natural joint movement.',
    'Minimally Invasive Hip Replacement': 'Advanced surgical techniques using smaller incisions to minimize tissue damage, reduce pain, and accelerate recovery compared to traditional hip replacement surgery.',
    'Partial Knee Replacement': 'A conservative approach that preserves healthy bone and tissue by replacing only the damaged part of the knee, resulting in faster recovery and more natural knee movement.',
    'Complex Primary Joint Replacement': 'Specialized procedures for patients with severe joint damage or deformities, using advanced techniques and custom implants for optimal results.',
    'Revision Joint Replacement': 'Expert care for patients who have had previous joint replacements that require revision due to wear, loosening, or other complications.',
    'Arthroscopic Knee Surgery': 'Minimally invasive procedure using a small camera to diagnose and treat various knee conditions, including meniscus tears and cartilage damage.',
    'ACL Reconstruction': 'Advanced surgical techniques to reconstruct the anterior cruciate ligament using either patient\'s own tissue or donor tissue for optimal stability and function.',
    'Meniscus Repair & Cartilage Restoration': 'Specialized procedures to repair or replace damaged knee cartilage, helping to restore normal joint function and prevent arthritis progression.',
    'Shoulder Replacement & Rotator Cuff Repair': 'Comprehensive shoulder care including total and partial joint replacement, as well as advanced techniques for rotator cuff injuries.',
    'Joint Preservation Techniques': 'Early intervention strategies to delay or prevent the need for joint replacement through specialized treatments and lifestyle modifications.',
    'Fracture Management': 'Comprehensive care for bone fractures, from emergency treatment to rehabilitation, using the latest fixation techniques.',
    'Sports Injury Treatment': 'Specialized care for athletes at all levels, focusing on rapid recovery and return to sport with reduced risk of re-injury.',
    'Knee & Hip Arthritis Management': 'Comprehensive non-surgical and surgical treatment options for managing arthritis pain and improving joint function.',
    'Joint Injection Therapies': 'Minimally invasive treatments including viscosupplementation and PRP injections to relieve pain and improve joint mobility.',
    'Kidney Transplantation Program': 'Comprehensive transplant services with 300+ successful transplants, giving patients a complete second chance at life with excellent long-term outcomes.',
    'Chronic Kidney Disease Management': 'Early detection, progression slowing, and comprehensive care to help patients maintain quality of life while managing kidney function decline.',
    'Acute Kidney Injury Treatment': 'Rapid diagnosis and intervention for sudden kidney function loss, with advanced monitoring and treatment protocols for optimal recovery.',
    'Autoimmune Kidney Diseases': 'Specialized care for lupus nephritis, vasculitis, and other autoimmune conditions affecting kidney function with targeted immunotherapy.',
    'Genetic Kidney Disorders': 'Expert management of inherited kidney diseases including polycystic kidney disease and genetic nephritis with family counseling.',
    'Pediatric Nephrology': 'Specialized kidney care for children and adolescents, addressing congenital abnormalities and developmental kidney issues with family-centered approach.',
    'Spinal Decompression': 'Surgical procedure to relieve pressure on spinal nerves, often used for herniated discs or spinal stenosis.',
    'Spinal Fusion Surgery': 'Procedure to join two or more vertebrae together to stabilize the spine and reduce pain.',
    'Minimally Invasive Spine Surgery': 'Advanced techniques using smaller incisions for reduced tissue damage and faster recovery.',
    'Disc Replacement Surgery': 'Surgical replacement of damaged spinal discs with artificial ones to maintain motion.',
    'Scoliosis Correction': 'Surgical procedures to correct abnormal curvature of the spine, especially in children and adolescents.',
    'Fracture Fixation': 'Surgical stabilization of broken bones using plates, screws, or rods to promote proper healing.',
    'Hemodialysis': 'A life-sustaining treatment that uses a machine to filter waste products and excess fluids from the blood when the kidneys can no longer perform this function effectively. Our center offers state-of-the-art hemodialysis with personalized treatment plans.',
    'Peritoneal Dialysis': 'A home-based dialysis option that uses the lining of the abdomen (peritoneum) to filter blood. This flexible treatment allows patients to perform dialysis at home or work, offering greater independence and lifestyle flexibility.',
    'Home Hemodialysis': 'Advanced dialysis treatment performed at home with the support of our specialized training program. Patients benefit from more frequent treatments that can be scheduled around their lifestyle, often leading to better outcomes.',
    'Nocturnal Dialysis': 'Gentler, longer dialysis treatments performed at night while sleeping. This approach provides better toxin clearance and improved overall health with fewer dietary restrictions.',
    'Pediatric Dialysis': 'Specialized dialysis care for children with kidney failure, provided by our pediatric nephrology team in a child-friendly environment with age-appropriate support and education.',
    'Dialysis Access Management': 'Comprehensive care for vascular access including arteriovenous fistulas, grafts, and catheters. Our team ensures optimal access function and minimizes complications through regular monitoring and timely interventions.',
    'Ureteroscopy (URS) & RIRS': 'Minimally invasive endoscopic procedures to diagnose and treat kidney stones and ureteral conditions. RIRS (Retrograde Intrarenal Surgery) allows treatment of stones in the kidney without any external incisions, offering faster recovery and minimal discomfort.',
    'Percutaneous Nephrolithotomy (PCNL)': 'Advanced minimally invasive procedure for removing large or complex kidney stones through a small puncture in the back. This technique offers excellent stone clearance rates with shorter hospital stays and faster recovery compared to open surgery.',
    'Transurethral Resection of Prostate (TURP)': 'Gold standard surgical treatment for benign prostatic hyperplasia (BPH). This minimally invasive procedure removes excess prostate tissue to relieve urinary symptoms, performed through the urethra without external incisions.',
    'Urethroplasty': 'Reconstructive surgery to repair urethral strictures and restore normal urinary flow. Our surgeons use advanced techniques including tissue grafts and flaps to achieve optimal long-term outcomes with minimal recurrence.',
    'Laser Prostate Surgery': 'State-of-the-art laser technology (Holmium or Thulium laser) for treating enlarged prostate with minimal bleeding, shorter catheterization time, and faster recovery. Ideal for patients on blood thinners or with large prostates.',
    'Pediatric Urology': 'Specialized care for children with urological conditions including congenital abnormalities, urinary tract infections, bedwetting, and developmental issues. Our child-friendly approach ensures comfort and optimal outcomes for young patients.',
    'Urological Cancer Treatment': 'Comprehensive multidisciplinary care for bladder, prostate, kidney, and testicular cancers. We offer advanced surgical techniques including robotic surgery, along with chemotherapy and immunotherapy for complete cancer management.',
    'Urinary Incontinence Treatment': 'Personalized treatment plans for urinary leakage including behavioral therapy, medications, pelvic floor exercises, and surgical options like sling procedures. We help restore confidence and quality of life for both men and women.',
    'Joint Preservation Surgery': 'Procedures to repair and preserve damaged joints, delaying or preventing the need for replacement.',
    'Cartilage Restoration': 'Techniques to repair or regenerate damaged joint cartilage, including microfracture and transplantation.',
    'Sports Injury Management': 'Comprehensive care for sports-related injuries, from diagnosis through rehabilitation.',
    'Pediatric Orthopedic Care': 'Specialized treatment for children with bone and joint disorders, including congenital conditions.',
    'Hand & Wrist Surgery': 'Surgical treatment of conditions affecting the hand, wrist, and fingers, including carpal tunnel release.',
    'Foot & Ankle Surgery': 'Procedures to treat conditions affecting the foot and ankle, including bunions and Achilles tendon repair.',
    'Osteoporosis Treatment': 'Comprehensive management of bone loss and prevention of fractures in at-risk patients.',
  };

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Service Not Found</h2>
          <p className="text-gray-600 mb-6">The requested service could not be found.</p>
          <Link 
            to="/services" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className={`${service.bgColor} py-16`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md mb-6"
            >
              <service.icon className={`h-8 w-8 ${service.color}`} />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              {service.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-600 mb-8"
            >
              {service.description}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              {/* Left Column - Overview */}
              <div className="md:col-span-2">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                  <p className="text-gray-600 mb-6">{service.overview}</p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature: string, index: number) => (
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
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Procedures & Treatments</h2>
                    {hasTabbedProcedures(service) && (
                      <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                        <button
                          onClick={() => setActiveTab('nephrology')}
                          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                            activeTab === 'nephrology' ? 'bg-white text-sky-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          Nephrology
                        </button>
                        <button
                          onClick={() => setActiveTab('dialysis')}
                          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                            activeTab === 'dialysis' ? 'bg-white text-sky-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          Dialysis
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {getProcedures(service).map((procedure: string, index: number) => (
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
                                {procedureDescriptions[procedure] || 'Personalized primary care and geriatric services focusing on preventive health, chronic disease management, and overall wellness for all ages.'}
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
                      {service.doctors !== undefined && (
                        <div className="flex items-center">
                          <div className="p-2 rounded-lg bg-white mr-4">
                            <Users className={`h-5 w-5 ${service.color}`} />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Expert Doctors</p>
                            <p className="font-semibold text-gray-900">{service.doctors!}+ Specialists</p>
                          </div>
                        </div>
                      )}
                      
                      {service.successRate !== undefined && (
                        <div className="flex items-center">
                          <div className="p-2 rounded-lg bg-white mr-4">
                            <Award className={`h-5 w-5 ${service.color}`} />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Success Rate</p>
                            <p className="font-semibold text-gray-900">{(service as any).successRate}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 space-y-3">
                      <Link
                        to="/appointment"
                        className="block w-full text-center bg-sky-600 hover:bg-sky-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                      >
                        Book Appointment
                      </Link>
                      <Link
                        to="/contact"
                        className="block w-full text-center border-2 border-sky-600 text-sky-600 hover:bg-sky-50 font-medium py-3 px-4 rounded-lg transition-colors"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
                    <p className="text-gray-600 mb-4">Our team is available 24/7 to assist you with any questions or to schedule an appointment.</p>
                    <div className="space-y-3">
                      <a 
                        href="tel:+919000000000" 
                        className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                      >
                        <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Call Now
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NephrologyUrologyPage;
