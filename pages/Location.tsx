import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Transition from '../components/ui/Transition';
import Button from '../components/ui/Button';

const Location: React.FC = () => {
  return (
    <Transition>
      <div className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          
          <div className="flex flex-col justify-center">
            <h1 className="serif text-5xl text-[#2C2C2C] mb-8">Visit Us</h1>
            <p className="text-[#2C2C2C]/60 mb-12 font-light leading-relaxed max-w-md">
              Located in the serene Teachers Colony of Patamata, our space is designed for quiet reflection and community connection. Ample parking available.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#8C6B5D]"><MapPin size={20} /></div>
                <div>
                  <h3 className="uppercase tracking-widest text-xs font-bold mb-2">Address</h3>
                  <p className="text-[#2C2C2C]/80 font-light">
                    Verandah Coffee Roasters<br/>
                    59A-18/1-5, Teachers Colony<br/>
                    Patamata, Vijayawada<br/>
                    Andhra Pradesh 520008
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#8C6B5D]"><Clock size={20} /></div>
                <div>
                  <h3 className="uppercase tracking-widest text-xs font-bold mb-2">Opening Hours</h3>
                  <p className="text-[#2C2C2C]/80 font-light">Mon - Fri: 8:00 AM - 10:00 PM</p>
                  <p className="text-[#2C2C2C]/80 font-light">Sat - Sun: 9:00 AM - 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#8C6B5D]"><Phone size={20} /></div>
                <div>
                  <h3 className="uppercase tracking-widest text-xs font-bold mb-2">Contact</h3>
                  <p className="text-[#2C2C2C]/80 font-light">+91 98765 43210</p>
                  <p className="text-[#2C2C2C]/80 font-light">hello@verandahcoffee.in</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <a href="https://www.google.com/maps/search/?api=1&query=16.50472584,80.66330686" target="_blank" rel="noreferrer">
                 <Button variant="outline">Get Directions</Button>
               </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-[500px] bg-gray-200 relative overflow-hidden rounded-sm shadow-lg"
          >
            {/* Embed Google Map with specific coordinates */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3825.467475148011!2d80.6607319111815!3d16.50472584328514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDMwJzE3LjAiTiA4MMKwMzknNDcuOSJF!5e0!3m2!1sen!2sin!4v1710925200000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </Transition>
  );
};

export default Location;