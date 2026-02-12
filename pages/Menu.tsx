import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Transition from '../components/ui/Transition';
import { MENU_DATA } from '../constants';

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState(MENU_DATA[0].id);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const activeCategory = MENU_DATA.find(cat => cat.id === activeTab);

  const toggleItem = (id: string) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <Transition>
      <div className="pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="serif text-5xl text-[#2C2C2C] mb-4">Our Menu</h1>
            <p className="text-[#2C2C2C]/50 font-light">Seasonally curated, locally sourced.</p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-[#2C2C2C]/10 pb-4">
            {MENU_DATA.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveTab(category.id);
                  setExpandedItem(null);
                }}
                className={`text-sm uppercase tracking-widest pb-4 relative transition-colors ${
                  activeTab === category.id ? 'text-[#8C6B5D]' : 'text-[#2C2C2C]/60 hover:text-[#2C2C2C]'
                }`}
              >
                {category.label}
                {activeTab === category.id && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8C6B5D]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-x-12 gap-y-6"
              >
                {activeCategory?.items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    onClick={() => toggleItem(item.id)}
                    className={`group cursor-pointer p-6 rounded-sm transition-colors duration-300 ${expandedItem === item.id ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
                  >
                    <motion.div layout className="flex justify-between items-start mb-2">
                      <h3 className={`serif text-xl transition-colors ${expandedItem === item.id ? 'text-[#8C6B5D]' : 'text-[#2C2C2C]'}`}>
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-4">
                        <span className="font-medium text-[#2C2C2C] text-sm">{item.price}</span>
                        <span className="text-[#2C2C2C]/20">
                          {expandedItem === item.id ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </div>
                    </motion.div>
                    
                    <motion.p layout className="text-[#2C2C2C]/60 text-sm font-light leading-relaxed">
                      {item.description}
                    </motion.p>

                    <AnimatePresence>
                      {expandedItem === item.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-[#2C2C2C]/10 flex gap-2">
                            <span className="px-2 py-1 bg-[#F9F8F6] text-[10px] uppercase tracking-wider text-[#2C2C2C]/60 rounded">Fresh</span>
                            <span className="px-2 py-1 bg-[#F9F8F6] text-[10px] uppercase tracking-wider text-[#2C2C2C]/60 rounded">Organic</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="mt-20 text-center">
            <p className="text-xs text-[#2C2C2C]/40 italic">
              * Please inform our staff of any allergies. Taxes as applicable.
            </p>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default Menu;