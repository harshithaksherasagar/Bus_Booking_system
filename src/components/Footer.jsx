import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';

export const Footer = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={fadeIn} className="space-y-4">
            <h3 className="text-xl font-bold flex items-center">
              <span className="text-red-500 mr-2">Journey</span>Comfort
            </h3>
            <p className="text-slate-300 text-sm">
              Experience premium bus travel with our state-of-the-art booking platform. We connect you to thousands of destinations with comfort and style.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors p-2 rounded-full">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors p-2 rounded-full">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors p-2 rounded-full">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors p-2 rounded-full">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeIn} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact Us', 'FAQs'].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-slate-300 hover:text-red-500 transition-colors flex items-center">
                    <ChevronRight size={14} className="mr-2" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeIn} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {['Bus Tickets', 'Tour Packages', 'Corporate Travel', 'Group Bookings', 'Travel Insurance'].map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-slate-300 hover:text-red-500 transition-colors flex items-center">
                    <ChevronRight size={14} className="mr-2" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
<motion.div variants={fadeIn} className="space-y-4">
  <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
  <ul className="space-y-3">
    <li className="flex items-start">
      <MapPin size={18} className="text-red-500 mr-2 mt-1 flex-shrink-0" />
      <span className="text-slate-300">
        Journey Comfort Travels<br />
        3rd Floor, Hitech City Plaza,<br />
        Madhapur, Hyderabad<br />
        Telangana - 500081, India
      </span>
    </li>
    <li className="flex items-center">
      <Phone size={18} className="text-red-500 mr-2 flex-shrink-0" />
      <span className="text-slate-300">+91 40 6123 4567 (Office)</span>
    </li>
    <li className="flex items-center">
      <Mail size={18} className="text-red-500 mr-2 flex-shrink-0" />
      <span className="text-slate-300">support@journeycomfort.com<br />bookings@journeycomfort.com</span>
    </li>
    <li className="flex items-center">
      <Clock size={18} className="text-red-500 mr-2 flex-shrink-0" />
      <span className="text-slate-300">
        (24/7 Support Available)
      </span>
    </li>
  </ul>
</motion.div>
</motion.div>
        {/* Newsletter */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="bg-slate-800 p-6 rounded-lg mb-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold">Subscribe to our Newsletter</h3>
              <p className="text-slate-300 text-sm">Get the latest updates and offers directly in your inbox</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="py-2 px-4 rounded-l-md focus:outline-none text-slate-800 w-full md:w-auto"
              />
              <button className="bg-red-500 hover:bg-red-600 py-2 px-4 rounded-r-md transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-700 mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-slate-400 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Journey Comfort. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-slate-400 hover:text-red-500 text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-red-500 text-sm">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-red-500 text-sm">Cookie Policy</a>
          </div>
        </div>

        {/* App Download */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="flex justify-center mt-8"
        >
          <div className="flex items-center space-x-2 text-slate-400 text-sm">
            <span>Download our app:</span>
            <button className="bg-slate-800 hover:bg-slate-700 py-1 px-3 rounded-md flex items-center transition-colors">
              <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.928 2.072a.95.95 0 00-.472.12L7.513 7.561a.93.93 0 00-.513.832v12.214a.93.93 0 00.513.832l9.943 5.369a.95.95 0 00.472.12.95.95 0 00.472-.12l9.943-5.37a.93.93 0 00.513-.83V8.391a.93.93 0 00-.513-.83l-9.943-5.37a.95.95 0 00-.472-.12z"/>
              </svg>
              <span>Google Play</span>
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 py-1 px-3 rounded-md flex items-center transition-colors">
              <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.8-3.29-.8-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83"/>
              </svg>
              <span>App Store</span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;