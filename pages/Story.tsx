import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Transition from '../components/ui/Transition';
import { IMAGES } from '../constants';

const StorySection: React.FC<{ 
  title: string; 
  text: string; 
  image: string; 
  reversed?: boolean;
}> = ({ title, text, image, reversed = false }) => {
  return (
    <div className={`flex flex-col md:flex-row ${reversed ? 'md:flex-row-reverse' : ''} min-h-[80vh]`}>
      <div className="w-full md:w-1/2 relative overflow-hidden h-[50vh] md:h-auto">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={image} 
          alt={title} 
          className="w-full h-full object-cover absolute inset-0"
        />
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 bg-[#F9F8F6]">
        <div className="max-w-md">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="serif text-4xl mb-8 text-[#2C2C2C]"
          >
            {title}
          </motion.h2>
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.2, duration: 0.6 }}
             className="w-12 h-0.5 bg-[#8C6B5D] mb-8"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[#2C2C2C]/70 leading-loose font-light"
          >
            {text}
          </motion.p>
        </div>
      </div>
    </div>
  );
};

const Story: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <Transition>
      <div className="pt-24 pb-12">
        <div className="text-center px-6 mb-20 max-w-3xl mx-auto">
           <motion.span 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="text-[#8C6B5D] uppercase tracking-widest text-xs font-bold mb-4 block"
           >
             Since 2024
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="serif text-5xl md:text-7xl text-[#2C2C2C] mb-8"
           >
             The Verandah Story
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-lg text-[#2C2C2C]/60 font-light italic"
           >
             "Bringing the culture of slow coffee to the city of victory."
           </motion.p>
        </div>

        <StorySection 
          title="From Bean to Cup"
          text="We believe that great coffee starts at the source. We partner directly with estates in Coorg and Chikmagalur to source AA Grade Arabica. Our roasting profile is developed to highlight the natural sweetness and acidity of the bean, avoiding the bitterness of over-roasting."
          image={IMAGES.story1}
        />

        <StorySection 
          title="The Art of Brewing"
          text="Whether it is a precise V60 Pour Over or a creamy Cappuccino, our baristas are trained artists. We measure every gram and time every second to ensure consistency. It's not just chemistry; it's culinary art."
          image={IMAGES.story2}
          reversed
        />

        <StorySection 
          title="A Space for Thought"
          text="Verandah was designed as a counter-pace to the busy streets of Vijayawada. Our interiors use natural materials—wood, stone, and linen—to create an acoustic and visual softness. It is a place to think, to read, and to converse."
          image={IMAGES.ambience2}
        />
      </div>
    </Transition>
  );
};

export default Story;