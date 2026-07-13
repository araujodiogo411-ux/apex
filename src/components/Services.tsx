/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { Sparkles, Award, Globe, FileText, Cpu, CheckCircle } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles: Sparkles,
  Award: Award,
  Globe: Globe,
  FileText: FileText,
  Cpu: Cpu
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-dark bg-grid-pattern relative border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs text-brand-cyan uppercase tracking-[0.25em] font-bold block">
            NOSSAS SOLUÇÕES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tighter">
            SERVIÇOS ESPECIALIZADOS COM <span className="text-brand-cyan">EXCELÊNCIA APEX</span>
          </h2>
          <p className="font-sans text-base text-gray-400 font-light leading-relaxed">
            Desenvolvemos soluções digitais de alto padrão para posicionar sua marca com destaque, elegância e autoridade no ambiente online.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#141414] border border-[#222] rounded-xl p-8 hover:border-brand-cyan/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative z-10 space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-[#0D0D0D] border border-[#222] group-hover:border-brand-cyan/40 text-brand-cyan transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-cyan transition-colors tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm text-gray-400 font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-2.5 pt-2">
                    {service.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5 text-xs text-gray-400 font-sans font-light">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA Indicator */}
                <div className="relative z-10 pt-6 mt-6 border-t border-[#222] flex items-center justify-between text-xs font-mono tracking-wider">
                  <span className="text-gray-600">APEXCRAFT // PRO</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
