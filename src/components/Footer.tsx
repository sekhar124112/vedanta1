import { MapPin, Phone, Mail, Heart, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import vedantaLogo from '../assets/images/vedanta-logo.jpg';

const Footer = () => {
  const services = [
    { name: 'Nephrology', path: '/services#nephrology' },
    { name: 'Urology', path: '/services#urology' },
    { name: 'Orthopedic', path: '/services#orthopedics' },
    { name: 'Pediatrics', path: '/services#pediatrics' },
    { name: 'General Physician', path: '/services#general-medicine' },
    { name: 'Emergency Care', path: '/services#emergency' },
    { name: 'Periodontics & Cosmetic Dentistry', path: '/services#dental-care' }
  ];

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Doctors', path: '/doctors' },
    { name: 'Medical Services', path: '/services' },
    { name: 'Health Packages', path: '/packages' }
  ];

  return (
    <footer id="contact" className="bg-gray-900 text-white" itemScope itemType="https://schema.org/Hospital">
      {/* Emergency Banner */}
      <div className="bg-gradient-to-r from-gold to-goldDark py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-4 text-center">
            <Phone className="h-5 w-5" />
            <span className="font-semibold" itemProp="telephone">24/7 Emergency Helpline: +91 8099599100</span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 pt-12 pb-16">
        <div className="grid lg:grid-cols-4 gap-24">
          {/* Hospital Info */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center mb-6">
              <img 
                src={vedantaLogo} 
                alt="Vedanta Hospital Logo" 
                className="h-10 w-10 mr-3 rounded-full object-cover shadow-md"
                itemProp="logo"
              />
              <div className="text-2xl font-bold" itemProp="name">
                <span className="text-red-600 font-bold">Vedanta</span><span className="text-goldLight ml-1">Hospitals</span>
              </div>
            </a>
            <p className="text-gray-300 mb-6 leading-relaxed" itemProp="description">
              Leading healthcare provider committed to delivering exceptional medical care 
              with cutting-edge technology and compassionate service across India.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61586273122516" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-gradient-to-r hover:from-gold hover:to-goldDark transition-all duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-gradient-to-r hover:from-gold hover:to-goldDark transition-all duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-gradient-to-r hover:from-gold hover:to-goldDark transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-gradient-to-r hover:from-gold hover:to-goldDark transition-all duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-gradient-to-r hover:from-gold hover:to-goldDark transition-all duration-300">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Medical Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.path} 
                    className="text-gray-300 hover:text-amber-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-1 text-amber-400" />
                <p className="text-gray-300" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <span itemProp="streetAddress"># 15-11-154, Near Best Price</span>,{' '}
                  <span itemProp="streetAddress">Mangalagiri Road</span>,{' '}
                  <span itemProp="addressLocality">Guntur</span>,{' '}
                  <span itemProp="addressRegion">Andhra Pradesh</span>{' '}
                  <span itemProp="postalCode">522001</span>
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-gray-300 text-sm">+91-863-234-5678</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-gray-300 text-sm">info@vedantahospitals.in</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Vedanta Hospital. All rights reserved. Licensed by Healthcare Regulatory Board.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Sitemap</a>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Heart className="h-4 w-4 text-red-400" />
              <span>Made with care for your health</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;