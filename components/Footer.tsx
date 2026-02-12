import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-emerald-400">Moksh: The Magfirat</h3>
            <p className="text-gray-400 mb-4">
              "Need Of Every Soul"
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are dedicated to uplifting the underprivileged through education, career counselling, legal aid, and community support. Join us in making the world a better place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/social-work" className="text-gray-400 hover:text-emerald-400 transition-colors">Our Social Work</Link></li>
              <li><Link to="/goals" className="text-gray-400 hover:text-emerald-400 transition-colors">Our Ideas & Goals</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-emerald-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-emerald-400 transition-colors">Career Counselling</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-emerald-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Moksh Library, Block 10,<br/>
                  Ashiyana Housing Society,<br/>
                  Jajmau, Kanpur, UP, 208010
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400 text-sm">8858272425, 7007397430</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400 text-sm break-all">mokshthemagfiratfoundation@gmail.com</span>
              </li>
            </ul>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Moksh: The Magfirat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;