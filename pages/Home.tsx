import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import Transition from '../components/ui/Transition';
import Button from '../components/ui/Button';
import { IMAGES, REVIEWS } from '../constants';

const Home: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] as const
      } 
    }
  };

  return (
    <Transition>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img 
              src={IMAGES.hero} 
              alt="Verandah Cafe Interior" 
              className="w-full h-full object-cover opacity-90"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
        </div>

        <div className="relative z-10 text-center text-[#F9F8F6] px-6 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-medium"
          >
            Vijayawada, India
          </motion.h2>
          
          <motion.h1 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="serif text-5xl md:text-7xl lg:text-8xl mb-10 leading-tight"
          >
            <div className="overflow-hidden">
              <motion.span variants={itemVariants} className="inline-block">Brewed</motion.span>{" "}
              <motion.span variants={itemVariants} className="inline-block">for</motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span variants={itemVariants} className="italic text-[#D4C5B9] inline-block">Moments.</motion.span>
            </div>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <Link to="/story">
              <button className="px-8 py-3 border border-[#F9F8F6] text-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#2C2C2C] transition-all duration-300 uppercase tracking-widest text-xs">
                Explore The Café
              </button>
            </Link>
            <Link to="/booking">
              <button className="px-8 py-3 bg-[#F9F8F6] text-[#2C2C2C] hover:bg-[#D4C5B9] transition-all duration-300 uppercase tracking-widest text-xs">
                Book A Table
              </button>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#F9F8F6]/70 animate-bounce"
        >
          <ArrowDown size={24} strokeWidth={1} />
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 bg-[#F9F8F6]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#8C6B5D] uppercase tracking-widest text-xs font-bold mb-6 block">Our Philosophy</span>
            <h2 className="serif text-3xl md:text-5xl leading-tight mb-8 text-[#2C2C2C]">
              Coffee is not just a beverage. It is a ritual of silence, flavor, and connection.
            </h2>
            <p className="text-[#2C2C2C]/70 leading-relaxed mb-10 font-light text-lg">
              Located in the vibrant heart of Vijayawada, Verandah is an ode to slow living. 
              We roast our beans in small batches and serve food that nourishes the soul. 
              Come, take a seat, and let time slow down.
            </p>
            <Link to="/menu">
              <Button variant="outline">View Menu</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="grid md:grid-cols-2 min-h-[600px]">
        <div className="relative h-full min-h-[400px] overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            src={IMAGES.story1} 
            alt="Roasting" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
        </div>
        <div className="bg-[#2C2C2C] text-[#F9F8F6] flex flex-col justify-center p-12 md:p-20">
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h3 className="serif text-4xl mb-6">The Roast</h3>
            <p className="text-white/70 mb-8 leading-relaxed font-light text-lg">
              Every bean tells a story of its origin. We source ethically and roast carefully to bring out the distinct notes of chocolate, fruit, and earthiness inherent in Indian coffee estates.
            </p>
            <Link to="/story" className="text-[#8C6B5D] hover:text-[#F9F8F6] transition-colors uppercase tracking-widest text-xs border-b border-[#8C6B5D] pb-1 w-fit">
              Read Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-24 px-6 bg-[#EBE7E4]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
             <h3 className="serif text-3xl md:text-4xl text-[#2C2C2C]">Loved by Locals</h3>
             <div className="flex gap-1">
               {[1,2,3,4,5].map(i => <span key={i} className="text-[#8C6B5D]">★</span>)}
             </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-[#F9F8F6] p-8 shadow-sm cursor-default"
              >
                <p className="text-[#2C2C2C]/80 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex justify-between items-center text-xs uppercase tracking-wider text-[#2C2C2C]/50">
                  <span>{review.name}</span>
                  <span>{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Transition>
  );
};

export default Home;