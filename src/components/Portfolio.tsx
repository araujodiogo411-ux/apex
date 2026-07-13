/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../data';
import { Camera, ExternalLink, ShieldCheck, Heart, MessageSquare } from 'lucide-react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  // Dynamic list of categories
  const categories = ['Todos', 'Criação de Sites', 'Identidade Visual', 'Slides & Apresentações'];

  // Filter items
  const filteredItems = activeCategory === 'Todos'
    ? PORTFOLIO
    : PORTFOLIO.filter(item => item.category === activeCategory);

  const getWhatsAppLink = (itemTitle: string) => {
    const text = encodeURIComponent(`Olá APEXcraft! Vi o projeto "${itemTitle}" no portfólio de vocês e gostaria de fazer um orçamento semelhante.`);
    return `https://wa.me/558597735167?text=${text}`;
  };

  return (
    <section id="portfolio" className="py-24 bg-brand-dark relative border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 text-left">
            <span className="font-mono text-xs text-brand-cyan uppercase tracking-[0.25em] font-bold block">
              PORTFÓLIO DE PROJETOS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tighter">
              GALERIA DE <span className="text-brand-cyan">TRABALHOS ENTREGUES</span>
            </h2>
            <p className="font-sans text-sm text-gray-400 max-w-xl font-light leading-relaxed">
              Navegue pelos projetos reais criados e produzidos pela APEXcraft Design. Cada peça carrega o selo de precisão absoluta e acabamento impecável.
            </p>
          </div>

          {/* Categories Tab Bar */}
          <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeCategory === category
                    ? 'bg-brand-cyan text-white border-brand-cyan'
                    : 'bg-transparent text-gray-400 border-[#222] hover:text-white hover:border-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-[#141414] rounded-xl overflow-hidden border border-[#222] flex flex-col justify-between hover:border-brand-cyan/20 transition-all duration-300"
              >
                {/* Pure text Info Section */}
                <div className="p-8 flex-grow flex flex-col justify-between space-y-6 relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 w-20 h-20 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none" />
                  
                  <div className="space-y-4">
                    {/* Header tags */}
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase bg-[#0D0D0D] text-brand-cyan border border-[#222] rounded">
                        {item.category}
                      </span>
                      <span className="font-mono text-[9px] text-gray-500">APEXCRAFT // PROJETO_{item.id}</span>
                    </div>

                    <h3 className="font-display font-black text-xl text-white group-hover:text-brand-cyan transition-colors tracking-tight uppercase">
                      {item.title}
                    </h3>

                    <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                      {item.description}
                    </p>

                    {/* Specifications List */}
                    {item.specs && (
                      <div className="space-y-2 pt-3 border-t border-[#222]/50">
                        <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest">ESPECIFICAÇÕES TÉCNICAS:</span>
                        <div className="grid grid-cols-1 gap-1">
                          {item.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-1.5 font-mono text-[10px] text-gray-400">
                              <span className="w-1 h-1 bg-brand-cyan rounded-full" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-[#222] flex items-center justify-between">
                    <span className="font-mono text-[9px] text-gray-600 uppercase">PRODUTO VERIFICADO</span>
                    <a
                      href={getWhatsAppLink(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white hover:border-brand-cyan hover:bg-brand-cyan hover:text-black text-white font-mono text-[10px] uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300 cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3" />
                      Pedir Semelhante
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
