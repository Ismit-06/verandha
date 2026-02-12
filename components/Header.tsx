import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Story', path: '/story' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Visit', path: '/location' },
  ];

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !isScrolled && !isMobileMenuOpen;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="z-50">
          <h1 className={`serif text-2xl font-bold tracking-tight transition-colors duration-300 ${
            isTransparent ? 'text-[#F9F8F6]' : 'text-[#2C2C2C]'
          }`}>
            VERANDAH
          </h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm uppercase tracking-widest transition-colors duration-300 ${
                isTransparent 
                  ? (location.pathname === link.path ? 'text-white border-b border-white' : 'text-white/80 hover:text-white')
                  : (location.pathname === link.path ? 'text-[#8C6B5D]' : 'text-[#2C2C2C] hover:text-[#8C6B5D]')
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/booking">
            <button className={`px-6 py-2 text-xs uppercase tracking-widest transition-colors rounded-sm duration-300 ${
              isTransparent 
                ? 'bg-[#F9F8F6] text-[#2C2C2C] hover:bg-[#F9F8F6]/90' 
                : 'bg-[#2C2C2C] text-[#F9F8F6] hover:bg-[#8C6B5D]'
            }`}>
              Book Table
            </button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden z-50 p-2 transition-colors duration-300 ${isTransparent ? 'text-[#F9F8F6]' : 'text-[#2C2C2C]'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-[#F9F8F6] z-40 flex flex-col items-center justify-center space-y-8"
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`serif text-3xl hover:text-[#8C6B5D] transition-colors ${
                    location.pathname === link.path ? 'text-[#8C6B5D]' : 'text-[#2C2C2C]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/booking" className="mt-8">
                <button className="px-8 py-3 bg-[#2C2C2C] text-[#F9F8F6] text-sm uppercase tracking-widest">
                  Book Table
                </button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;