import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Transition from '../components/ui/Transition';
import { IMAGES, GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef });
  
  // Create a seamless loop of images for the horizontal scroll
  const horizontalPhotos = [
    IMAGES.hero, IMAGES.ambience1, IMAGES.ambience2, IMAGES.story1, 
    IMAGES.story2, IMAGES.ambience3, IMAGES.food1, IMAGES.food2,
    IMAGES.exterior, IMAGES.detail1, IMAGES.crowd, IMAGES.evening
  ];

  return (
    <Transition>
      <div className="pt-32 pb-24">
        <div className="px-6 mb-16 max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="serif text-5xl text-[#2C2C2C] mb-4">Gallery</h1>
            <p className="text-[#2C2C2C]/60 font-light max-w-lg">
              A visual journey through the textures, lights, and moments that make Verandah unique.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 mb-32">
            {GALLERY_IMAGES.map((photo, index) => (
              <GalleryItem key={index} photo={photo} index={index} />
            ))}
          </div>
        </div>

        {/* Horizontal Scroll Section */}
        <div className="bg-[#2C2C2C] py-24 overflow-hidden">
          <div className="px-6 mb-12 max-w-7xl mx-auto">
            <h2 className="serif text-3xl text-[#F9F8F6]">Ambience & Details</h2>
          </div>
          <div className="relative w-full overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing pb-8">
            <div className="flex gap-8 px-6 min-w-max">
              {horizontalPhotos.map((src, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.8 }}
                  className="w-[300px] md:w-[500px] aspect-[4/3] flex-shrink-0 relative overflow-hidden bg-white/5"
                >
                  <img 
                    src={src} 
                    alt="Ambience" 
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

const GalleryItem: React.FC<{ photo: typeof GALLERY_IMAGES[0], index: number }> = ({ photo, index }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.6 }}
      viewport={{ once: true }}
      className={`relative group overflow-hidden ${photo.span} bg-gray-200`}
    >
      <img 
        src={photo.src} 
        alt={photo.title}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#E5E5E5] animate-pulse" />
      )}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="text-white serif text-xl tracking-wide border-b border-white pb-1">
          {photo.title}
        </span>
      </div>
    </motion.div>
  );
};

export default Gallery;