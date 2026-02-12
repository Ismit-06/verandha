import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle, ChevronRight } from 'lucide-react';
import Transition from '../components/ui/Transition';
import Button from '../components/ui/Button';

const InputField: React.FC<{
  label: string;
  name: string;
  type: string;
  value: string | number;
  onChange: (e: any) => void;
  required?: boolean;
  min?: string;
  max?: string;
  placeholder?: string;
  icon?: React.ReactNode;
}> = ({ label, icon, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <label className={`text-xs uppercase tracking-widest font-bold flex items-center gap-2 mb-2 transition-colors ${isFocused ? 'text-[#8C6B5D]' : 'text-[#2C2C2C]/60'}`}>
        {icon && <span className="text-[#8C6B5D]">{icon}</span>}
        {label}
      </label>
      <input 
        {...props}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full border-b border-[#2C2C2C]/20 py-3 text-[#2C2C2C] bg-transparent focus:border-[#8C6B5D] focus:outline-none transition-all duration-300 placeholder:text-[#2C2C2C]/20"
      />
      <div className={`absolute bottom-0 left-0 h-0.5 bg-[#8C6B5D] transition-all duration-300 ${isFocused ? 'w-full' : 'w-0'}`} />
    </div>
  );
};

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call and delay for animation
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 1500);
  };

  return (
    <Transition>
      <div className="min-h-screen pt-32 pb-24 px-6 flex items-center justify-center bg-[#F9F8F6]">
        <div className="w-full max-w-2xl bg-white p-8 md:p-16 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-12">
                  <span className="text-[#8C6B5D] uppercase tracking-widest text-xs font-bold mb-4 block">Reservations</span>
                  <h1 className="serif text-4xl text-[#2C2C2C] mb-2">Book a Table</h1>
                  <p className="text-[#2C2C2C]/50 font-light">
                    Join us for an unforgettable coffee experience.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <InputField 
                      label="Name" 
                      name="name" 
                      type="text" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                      placeholder="John Doe"
                    />
                    <InputField 
                      label="Phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      required 
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    <InputField 
                      label="Date" 
                      name="date" 
                      type="date" 
                      value={formData.date} 
                      onChange={handleChange} 
                      required 
                      icon={<Calendar size={14} />}
                    />
                    
                    <div className="relative group">
                      <label className="text-xs uppercase tracking-widest font-bold flex items-center gap-2 mb-2 text-[#2C2C2C]/60">
                        <span className="text-[#8C6B5D]"><Clock size={14} /></span> Time
                      </label>
                      <select 
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full border-b border-[#2C2C2C]/20 py-3 text-[#2C2C2C] bg-transparent focus:border-[#8C6B5D] focus:outline-none transition-all duration-300 appearance-none"
                      >
                        <option value="">Select Time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="13:00">01:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="17:00">05:00 PM</option>
                        <option value="19:00">07:00 PM</option>
                      </select>
                    </div>

                    <InputField 
                      label="Guests" 
                      name="guests" 
                      type="number" 
                      value={formData.guests} 
                      onChange={handleChange} 
                      required 
                      min="1"
                      max="10"
                      icon={<User size={14} />}
                    />
                  </div>

                  <div className="pt-8 text-center">
                    <Button type="submit" disabled={isSubmitting} className={isSubmitting ? "opacity-70" : ""}>
                      {isSubmitting ? "Processing..." : "Confirm Request"}
                    </Button>
                  </div>
                  
                  <p className="text-center text-xs text-[#2C2C2C]/40 mt-4">
                    Reservations are subject to availability. We’ll confirm shortly via SMS/Call.
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-10"
              >
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="w-20 h-20 bg-[#6B8C7A] rounded-full flex items-center justify-center text-white mb-8 shadow-lg"
                >
                  <CheckCircle size={40} strokeWidth={1.5} />
                </motion.div>
                <h2 className="serif text-3xl text-[#2C2C2C] mb-4">Request Received</h2>
                <div className="w-12 h-1 bg-[#2C2C2C]/10 mb-6 mx-auto" />
                <p className="text-[#2C2C2C]/60 mb-2">
                  Thank you, <span className="font-medium text-[#2C2C2C]">{formData.name}</span>.
                </p>
                <p className="text-[#2C2C2C]/60 mb-10 max-w-sm">
                   We have received your table request for <span className="font-medium text-[#2C2C2C]">{formData.guests} guests</span> on <span className="font-medium text-[#2C2C2C]">{formData.date}</span> at <span className="font-medium text-[#2C2C2C]">{formData.time}</span>.
                </p>
                <Button variant="outline" onClick={() => setStep(1)}>Book Another Table</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Transition>
  );
};

export default Booking;