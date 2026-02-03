import { useState } from 'react';
import { Search, Filter, ChevronRight, User, Calendar, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface NewsProps {
  showHelloKidneyHeader?: boolean;
  hideHelloKidneyArticle?: boolean;
  hideSearch?: boolean;
}

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const articles = [
    {
      title: 'Introducing HelloKidney.ai: Revolutionizing Kidney Care',
      excerpt: 'Vedanta Hospitals proudly announces the launch of HelloKidney.ai, our AI-powered platform for comprehensive kidney health management and personalized care.',
      author: 'Dr. R.K. Chinta',
      date: '2024-09-17',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      category: 'Innovation',
      link: '/ai-services/hello-kidney'
    },
    {
      title: 'New Study Shows Promising Results in Kidney Disease Treatment',
      excerpt: 'Our latest research on advanced kidney disease treatments has shown significant improvements in patient outcomes and quality of life.',
      author: 'Dr. Sarah Johnson',
      date: '2024-03-10',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      category: 'Research',
      link: '#'
    },
    {
      title: '5 Tips for Maintaining Kidney Health',
      excerpt: 'Learn about simple lifestyle changes that can help keep your kidneys healthy and prevent kidney disease.',
      author: 'Dr. Michael Chen',
      date: '2024-03-05',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      category: 'Wellness',
      link: '#'
    }
  ];

const News = ({ 
  showHelloKidneyHeader = true, 
  hideHelloKidneyArticle = false,
  hideSearch = false 
}: NewsProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Filter out HelloKidney article if needed
  const filteredArticles = hideHelloKidneyArticle 
    ? articles.filter(article => !article.title.includes('HelloKidney'))
    : [...articles];

  // Get unique categories from filtered articles
  const categories = ['All', ...new Set(filteredArticles.map(article => article.category))];

  // Apply search and category filters
  const searchedArticles = hideSearch 
    ? filteredArticles 
    : filteredArticles.filter(article => {
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
        return matchesSearch && matchesCategory;
      });

  // Get featured article (first in the filtered array)
  const featuredArticle = searchedArticles[0];
  // Get remaining articles
  const otherArticles = searchedArticles.filter((_, index) => index !== 0);

  return (
    <section id="news" className="bg-gradient-to-b from-blue-50 to-white py-16">
      {/* Hero Section */}
      {showHelloKidneyHeader && (
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 mb-16">
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(to_bottom,transparent,white,transparent)]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
              >
                HelloKidney.ai <span className="text-blue-200">Updates</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
              >
                Stay informed about the latest in AI-powered kidney care, treatment innovations, and patient success stories.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-8"
                >
                  <a
                    href="#latest-updates"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                  >
                    Explore Latest Updates
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter */}
        {!hideSearch && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-12"
          >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>

            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
              <select
                className="appearance-none block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <ChevronRight className="h-5 w-5 text-gray-400 transform rotate-90" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
      {/* Featured Article */}  
        {featuredArticle && (
          <motion.div 
            className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/2">
                <img 
                  className="w-full h-64 md:h-full object-cover" 
                  src={featuredArticle.image} 
                  alt={featuredArticle.title} 
                />
              </div>
              <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold mb-1">
                  {featuredArticle.category}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {featuredArticle.title}
                </h2>
                <p className="mt-2 text-gray-600 mb-4">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="flex items-center mr-4">
                    <User className="h-4 w-4 mr-1" />
                    {featuredArticle.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(featuredArticle.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
                <a 
                  href={featuredArticle.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read full article
                  <ArrowRight className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Articles Grid */}
        <motion.div 
          id="latest-updates"
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Latest Updates</h2>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {otherArticles.map((article) => (
                <motion.article
                  key={article.title}
                  variants={item}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
                >
                  <img 
                    className="w-full h-48 object-cover" 
                    src={article.image} 
                    alt={article.title} 
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="uppercase tracking-wide text-xs text-blue-600 font-semibold mb-1">
                      {article.category}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mb-4">
                      <span className="flex items-center mr-3">
                        <User className="h-3 w-3 mr-1" />
                        {article.author}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                      <span className="flex items-center ml-3">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>
                    <a 
                      href={article.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center mt-auto"
                    >
                      Read more
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default News;