import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const NewsUpdatesPage = () => {
  const articles = [
    {
      id: 'hellokidney-launch',
      title: 'Introducing HelloKidney.ai: Revolutionizing Kidney Care',
      excerpt: 'Vedanta Hospitals proudly announces the launch of HelloKidney.ai, our AI-powered platform for comprehensive kidney health management and personalized care.',
      date: '2024-09-17',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      category: 'Innovation',
      link: '/ai-services/hello-kidney',
      content: `
        <p>We are excited to announce the launch of HelloKidney.ai, our revolutionary AI-powered platform designed to transform kidney care management. This innovative solution brings together cutting-edge technology and medical expertise to provide comprehensive care for patients with kidney disease, particularly those with diabetes and hypertension.</p>
        
        <h3 className="text-xl font-semibold mt-6 mb-3">Key Features:</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Early detection of Chronic Kidney Disease (CKD) using AI algorithms</li>
          <li>Personalized risk assessment based on individual health metrics</li>
          <li>Evidence-based treatment plans following KDIGO guidelines</li>
          <li>Integrated management of diabetes and hypertension</li>
          <li>Comprehensive CKD screening and monitoring</li>
          <li>Personalized lifestyle and dietary recommendations</li>
        </ul>
        
        <p>HelloKidney.ai represents our commitment to leveraging technology to improve patient outcomes and make quality kidney care more accessible. The platform is now available to all patients at Vedanta Hospitals.</p>
      `
    },
    // Add more news articles here
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Stay informed with the latest developments, announcements, and health insights from Vedanta Hospitals.
          </p>
        </div>
      </div>

      {/* News Articles */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {articles.map((article, index) => (
            <motion.article 
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden mb-12 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="md:flex">
                <div className="md:flex-shrink-0 md:w-1/3">
                  <img 
                    className="h-48 w-full object-cover md:h-full md:w-48 lg:w-64" 
                    src={article.image} 
                    alt={article.title} 
                  />
                </div>
                <div className="p-8 flex-1">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="mr-4">{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center">
                    <a 
                      href="https://www.hellokidney.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium flex items-center group"
                    >
                      Visit HelloKidney.ai
                      <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Join the HelloKidney.ai Community Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Join the HelloKidney.ai Community</h3>
          <p className="mb-6 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest updates on AI-powered kidney care, 
            treatment innovations, and early access to new features.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-sm opacity-80 mt-4">
            By subscribing, you agree to our <a href="https://hellokidney.ai/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsUpdatesPage;
