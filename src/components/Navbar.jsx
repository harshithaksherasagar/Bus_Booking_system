import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bus, User, Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Buses", path: "/buses" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" }
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav 
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <Bus className="text-red-500 mr-2" size={28} />
              <span className={`text-2xl font-bold ${scrolled ? 'text-slate-900' : 'text-white'}`}>BusReserve</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-1 py-2 text-sm font-medium transition-colors ${
                    scrolled 
                      ? location.pathname === link.path 
                        ? 'text-red-500' 
                        : 'text-slate-700 hover:text-red-500'
                      : location.pathname === link.path 
                        ? 'text-red-300' 
                        : 'text-white hover:text-red-300'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.span 
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500"
                      layoutId="navUnderline"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link 
                to="/login" 
                className={`flex items-center space-x-1 px-4 py-2 rounded-md transition-colors ${
                  scrolled 
                    ? 'text-slate-700 hover:bg-slate-100' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <User size={18} />
                <span>Login</span>
              </Link>
              <Link 
                to="/contact" 
                className={`flex items-center space-x-1 px-4 py-2 rounded-md transition-colors ${
                  scrolled 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-white hover:bg-white/90 text-red-500'
                }`}
              >
                <Phone size={18} />
                <span>Support</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-md transition-colors ${
                scrolled 
                  ? 'text-slate-700 hover:bg-slate-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 z-40 pt-20 bg-white md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4">
              <div className="flex flex-col space-y-4 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-4 py-3 rounded-md font-medium ${
                      location.pathname === link.path
                        ? 'bg-red-500 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-200">
                <Link 
                  to="/login" 
                  className="flex items-center space-x-2 px-4 py-3 rounded-md text-slate-700 hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={18} />
                  <span>Login</span>
                </Link>
                <Link 
                  to="/contact" 
                  className="flex items-center space-x-2 px-4 py-3 rounded-md bg-red-500 text-white mt-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone size={18} />
                  <span>Contact Support</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Add this at the top of your file
const AnimatePresence = ({ children }) => {
  return <>{children}</>;
};

export default Navbar;