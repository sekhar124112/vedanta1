import React, { useState, useEffect, useRef } from 'react';

const NephrologyUrologyExcellence: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'nephrology' | 'urology' | 'dialysis'>('nephrology');
  const [revealedElements, setRevealedElements] = useState<Set<number>>(new Set());
  const [countersAnimated, setCountersAnimated] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const scrollRevealRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      scrollRevealRefs.current.forEach((element, index) => {
        if (element) {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;
          
          if (elementTop < window.innerHeight - elementVisible) {
            setRevealedElements(prev => new Set(prev).add(index));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !countersAnimated) {
            setCountersAnimated(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, [countersAnimated]);

  const achievements = [
    { number: '300,000+', label: 'Life-Sustaining Dialysis Sessions' },
    { number: '300+', label: 'Successful Kidney Transplants' },
    { number: '10,000+', label: 'Urological Lives Transformed' },
    { number: '20 Years', label: 'of Medical Excellence' }
  ];

  const pillars = [
    {
      icon: '🧠',
      title: 'Unmatched Medical Expertise',
      description: 'Two decades of specialized experience in treating the most complex kidney and urological conditions. Our team\'s deep knowledge spans from simple kidney stones to intricate genetic kidney diseases.',
      stat: '20+ Years',
      statDesc: 'Combined clinical experience in nephrology and urology'
    },
    {
      icon: '🔬',
      title: 'Cutting-Edge Technology',
      description: 'State-of-the-art diagnostic and treatment technologies that enable precise diagnosis and minimally invasive treatments for complex kidney and urological conditions.',
      stat: 'Advanced Equipment',
      statDesc: 'Latest in dialysis, surgical, and diagnostic technology'
    },
    {
      icon: '🏥',
      title: 'Modern Infrastructure',
      description: 'Coastal Andhra Pradesh\'s largest dialysis center and comprehensive tertiary care facility, designed specifically for complex kidney and urological procedures.',
      stat: 'Largest Center',
      statDesc: 'Most comprehensive kidney care facility in the region'
    },
    {
      icon: '❤️',
      title: 'Compassionate Care',
      description: 'Every patient receives personalized attention and emotional support throughout their journey, from initial diagnosis through complete recovery and long-term follow-up care.',
      stat: 'Patient-Centered',
      statDesc: 'Comprehensive support for patients and families'
    }
  ];

  const services = {
    nephrology: [
      {
        name: 'Kidney Transplantation Program',
        description: 'Comprehensive transplant services with 300+ successful transplants, giving patients a complete second chance at life with excellent long-term outcomes.'
      },
      {
        name: 'Chronic Kidney Disease Management',
        description: 'Early detection, progression slowing, and comprehensive care to help patients maintain quality of life while managing kidney function decline.'
      },
      {
        name: 'Acute Kidney Injury Treatment',
        description: 'Rapid diagnosis and intervention for sudden kidney function loss, with advanced monitoring and treatment protocols for optimal recovery.'
      },
      {
        name: 'Autoimmune Kidney Diseases',
        description: 'Specialized care for lupus nephritis, vasculitis, and other autoimmune conditions affecting kidney function with targeted immunotherapy.'
      },
      {
        name: 'Genetic Kidney Disorders',
        description: 'Expert management of inherited kidney diseases including polycystic kidney disease and genetic nephritis with family counseling.'
      },
      {
        name: 'Pediatric Nephrology',
        description: 'Specialized kidney care for children and adolescents, addressing congenital abnormalities and developmental kidney issues with family-centered approach.'
      }
    ],
    urology: [
      {
        name: 'Kidney Stone Management',
        description: 'From simple stones to complex cases, using minimally invasive techniques including laser lithotripsy and endoscopic removal.'
      },
      {
        name: 'Congenital Urological Anomalies',
        description: 'Expert surgical correction of birth defects affecting urinary system, restoring normal function and improving quality of life.'
      },
      {
        name: 'Urological Cancer Treatment',
        description: 'Comprehensive care for kidney, bladder, and prostate cancers with advanced surgical techniques and multidisciplinary approach.'
      },
      {
        name: 'Reconstructive Urology',
        description: 'Complex surgical reconstruction for urinary tract abnormalities and trauma, restoring both function and dignity.'
      },
      {
        name: 'Minimally Invasive Surgery',
        description: 'Laparoscopic and robotic surgical techniques for faster recovery, less pain, and excellent cosmetic outcomes.'
      },
      {
        name: 'Urinary Incontinence Treatment',
        description: 'Comprehensive evaluation and treatment options for all types of urinary incontinence, restoring confidence and comfort.'
      }
    ],
    dialysis: [
      {
        name: 'Hemodialysis Excellence',
        description: 'Coastal Andhra Pradesh\'s largest dialysis center with 300,000+ sessions completed, ensuring patients maintain productive, quality lives.'
      },
      {
        name: 'Peritoneal Dialysis Program',
        description: 'Home-based dialysis options allowing patients greater independence and flexibility while maintaining excellent clinical outcomes.'
      },
      {
        name: 'Emergency Dialysis',
        description: '24/7 availability for urgent dialysis needs, providing immediate life-saving treatment when every moment counts.'
      },
      {
        name: 'Dialysis Access Management',
        description: 'Expert creation and maintenance of vascular access for dialysis, ensuring optimal treatment delivery and longevity.'
      },
      {
        name: 'Patient Education & Support',
        description: 'Comprehensive education programs helping patients and families understand and manage life with dialysis treatment.'
      },
      {
        name: 'Quality Assurance Program',
        description: 'Continuous monitoring and improvement of dialysis quality parameters ensuring the best possible outcomes for every patient.'
      }
    ]
  };

  const stories = [
    {
      type: 'Kidney Transplant Success',
      title: 'From Dialysis Dependence to Active Grandfather',
      content: '"Ramesh uncle came to us with end-stage kidney disease, requiring dialysis three times a week. After careful evaluation, we performed a successful kidney transplant using his daughter\'s kidney. Today, 2 years later, he plays with his grandchildren and has returned to his morning walks."',
      outcome: 'Complete kidney function restoration, medication compliance excellent, quality of life score improved from 3/10 to 9/10'
    },
    {
      type: 'Complex Urology',
      title: 'Congenital Anomaly Correction in Child',
      content: '"8-year-old Priya was born with a rare congenital urological anomaly affecting her kidney development. Our team performed a complex reconstructive surgery, preserving kidney function while correcting the structural abnormality. She now participates in all childhood activities without restrictions."',
      outcome: 'Normal kidney function preserved, complete surgical correction, child returned to normal school and play activities'
    },
    {
      type: 'Dialysis Excellence',
      title: 'Productive Life Despite Kidney Failure',
      content: '"Madhavi has been on our dialysis program for 4 years while awaiting transplant. Our comprehensive care approach, including nutritional support and psychological counseling, has allowed her to continue her teaching profession and maintain excellent health parameters throughout her treatment."',
      outcome: 'Maintained employment, excellent dialysis adequacy, active on transplant waiting list with optimal health status'
    }
  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-2/5 h-full opacity-60 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <path d="M200,200 Q400,100 600,200 T1000,200" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
            <circle cx="700" cy="300" r="150" fill="rgba(255,255,255,0.05)"/>
            <circle cx="800" cy="600" r="100" fill="rgba(255,255,255,0.08)"/>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center bg-white/15 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/20">
                <span className="text-2xl mr-3">🏆</span>
                <span>Pioneer in Kidney Care Since 2016</span>
              </div>
              
              <h1 className="text-5xl font-bold leading-tight mb-6">
                Centre of Excellence: <span className="text-blue-300">Nephrology & Urology</span>
              </h1>
              
              <p className="text-xl mb-8 opacity-95 leading-relaxed">
                Two decades of unwavering dedication to kidney and urological health. Where advanced medical expertise 
                meets compassionate care, transforming complex conditions into stories of hope and healing across Coastal Andhra Pradesh.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all hover:-translate-y-1">
                    <span className="text-3xl font-bold block mb-2 text-blue-300">{achievement.number}</span>
                    <span className="text-sm opacity-90">{achievement.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="w-72 h-72 bg-white/10 rounded-full flex items-center justify-center text-9xl backdrop-blur-md border-2 border-white/20">
                🫘
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Excellence Pillars */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-5">
          <div 
            ref={el => scrollRevealRefs.current[0] = el}
            className={`text-center mb-16 transition-all duration-700 ${revealedElements.has(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Four Pillars of Excellence</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach combines cutting-edge technology, deep medical expertise, 
              modern infrastructure, and compassionate care to deliver extraordinary outcomes.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => (
              <div 
                key={index}
                ref={el => scrollRevealRefs.current[index + 1] = el}
                className={`bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 border border-blue-100 relative overflow-hidden hover:-translate-y-2 ${revealedElements.has(index + 1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-green-500"></div>
                <span className="text-6xl block mb-6 bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent">{pillar.icon}</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{pillar.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">{pillar.description}</p>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <span className="text-3xl font-bold text-blue-600 block mb-2">{pillar.stat}</span>
                  <span className="text-gray-600 text-sm">{pillar.statDesc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div 
            ref={el => scrollRevealRefs.current[5] = el}
            className={`text-center mb-16 transition-all duration-700 ${revealedElements.has(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Care Across All Complexities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From routine procedures to the most challenging cases, our expertise covers the entire spectrum 
              of kidney and urological conditions with precision and compassion.
            </p>
          </div>
          
          <div className="flex justify-center mb-12 bg-gray-100 rounded-full p-2 max-w-2xl mx-auto">
            <button 
              onClick={() => setActiveTab('nephrology')}
              className={`flex-1 px-8 py-4 rounded-full font-semibold transition-all ${activeTab === 'nephrology' ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Nephrology Excellence
            </button>
            <button 
              onClick={() => setActiveTab('urology')}
              className={`flex-1 px-8 py-4 rounded-full font-semibold transition-all ${activeTab === 'urology' ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Urology Mastery
            </button>
            <button 
              onClick={() => setActiveTab('dialysis')}
              className={`flex-1 px-8 py-4 rounded-full font-semibold transition-all ${activeTab === 'dialysis' ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Dialysis Leadership
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services[activeTab].map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-8 rounded-2xl border-l-4 border-blue-600 hover:bg-white hover:shadow-lg transition-all hover:translate-x-1"
              >
                <h4 className="font-bold text-gray-900 mb-3 text-lg">{service.name}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-5">
          <div 
            ref={el => scrollRevealRefs.current[6] = el}
            className={`text-center mb-16 transition-all duration-700 ${revealedElements.has(6) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Lives Transformed, Families Renewed</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every number tells a human story. Behind our clinical achievements are real people living fuller, 
              healthier lives thanks to our comprehensive kidney and urological care.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div 
                key={index}
                ref={el => scrollRevealRefs.current[index + 7] = el}
                className={`bg-white p-10 rounded-3xl shadow-xl border border-blue-100 transition-all duration-700 ${revealedElements.has(index + 7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              >
                <span className="inline-block bg-gradient-to-r from-blue-600 to-green-500 text-white px-4 py-2 rounded-full text-xs font-semibold mb-6">
                  {story.type}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{story.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{story.content}</p>
                <div className="bg-green-50 text-green-700 p-4 rounded-xl border-l-4 border-green-500 font-medium">
                  <strong>Outcome:</strong> {story.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-4xl font-bold mb-4">Your Kidney & Urological Health Journey Starts Here</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of patients who have found hope, healing, and renewed life through our 
            Centre of Excellence in Nephrology and Urology.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#appointment" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-2xl transition-all">
              📅 Schedule Consultation
            </a>
            <a href="#second-opinion" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-3 hover:bg-white hover:text-gray-900 hover:-translate-y-1 transition-all">
              🩺 Get Second Opinion
            </a>
            <a href="tel:+919133332735" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-2xl transition-all">
              📞 Emergency: +91 913 333 2735
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NephrologyUrologyExcellence;