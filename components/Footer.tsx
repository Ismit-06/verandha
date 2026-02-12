import React from 'react';
import { Instagram, Facebook, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C2C2C] text-[#F9F8F6] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="serif text-2xl mb-6">Verandah Coffee</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            A sanctuary for coffee lovers in the heart of Vijayawada. 
            Slow down, sip, and savor the moment.
          </p>
        </div>
        
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[#8C6B5D]">Visit Us</h3>
          <address className="not-italic text-white/60 text-sm leading-relaxed mb-4">
            59A-18/1-5, Teachers Colony<br />
            Patamata, Vijayawada<br />
            Andhra Pradesh 520008, India
          </address>
          <a href="tel:+919876543210" className="block text-white/60 text-sm hover:text-white mb-2">+91 98765 43210</a>
          <a href="mailto:hello@verandahcoffee.in" className="block text-white/60 text-sm hover:text-white">hello@verandahcoffee.in</a>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[#8C6B5D]">Hours</h3>
          <ul className="text-white/60 text-sm leading-relaxed space-y-2">
            <li className="flex justify-between max-w-[200px]"><span>Mon - Fri</span> <span>8am - 10pm</span></li>
            <li className="flex justify-between max-w-[200px]"><span>Sat - Sun</span> <span>9am - 11pm</span></li>
          </ul>
          <div className="flex gap-4 mt-8">
            <a href="#" className="hover:text-[#8C6B5D] transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-[#8C6B5D] transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-[#8C6B5D] transition-colors"><MapPin size={20} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Verandah Coffee Roasters. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;