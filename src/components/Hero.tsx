/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Instagram, Compass, Cpu, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 bg-brand-dark bg-grid-pattern overflow-hidden border-b border-[#222]"
    >
      {/* Editorial side columns/lines */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#141414] border-l border-[#222] hidden lg:block pointer-events-none" />

      {/* Background Watermark */}
      <div className="absolute bottom-[10%] left-[-2%] text-[220px] sm:text-[280px] font-black opacity-[0.02] select-none pointer-events-none rotate-[-5deg] font-display text-white">
        APEX
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Copy and CTAs */}
        <div className="lg:col-span-7 text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border-l-2 border-brand-cyan pl-3 py-1 text-xs uppercase tracking-[0.2em] text-brand-cyan font-bold font-mono"
          >
            <span>ESTÚDIO DE DESIGN & DESENVOLVIMENTO DIGITAL</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[100px] leading-[0.85] font-black tracking-tighter text-white">
              DESIGN<br />
              <span className="text-brand-cyan">AUTORAL</span>
            </h1>
            <p className="font-sans text-lg text-gray-400 max-w-xl font-light leading-relaxed">
              Transformamos visões em marcas fortes e sites incríveis. Da criação de logomarcas sofisticadas a portais de alta performance, a <strong className="text-white font-medium">ApexCraft Design</strong> cria o posicionamento digital perfeito da sua marca diretamente de Pernambuco.
            </p>
          </motion.div>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#portfolio"
              id="hero-calc-cta"
              className="group flex items-center justify-center space-x-3 bg-white hover:bg-brand-cyan text-black hover:text-white py-4 px-8 rounded-full font-bold uppercase text-xs tracking-widest transition-all duration-300 transform hover:scale-105"
            >
              <Cpu className="w-4 h-4" />
              <span>Ver Nossos Projetos</span>
            </a>
            <a
              href="https://wa.me/558597735167?text=Olá!+Gostaria+de+fazer+um+projeto+personalizado+com+a+APEXcraft+Design."
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-cta"
              className="group flex items-center justify-center space-x-3 border border-white hover:border-brand-cyan text-white hover:text-brand-cyan py-4 px-8 rounded-full font-bold uppercase text-xs tracking-widest transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </motion.div>

          {/* Social and Trust */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-8 flex flex-wrap items-center gap-6 border-t border-[#222] text-gray-500 text-xs font-mono tracking-wider"
          >
            <span className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-brand-cyan" /> SITES & ECOMMERCES
            </span>
            <span className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-brand-cyan" /> BRANDING & SLIDES
            </span>
            <a
              href="https://www.instagram.com/apexcraft.design/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-brand-cyan transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-brand-cyan" /> @APEXCRAFT.DESIGN
            </a>
          </motion.div>
        </div>

        {/* Right Side: Showcase of Logo and Neon/Laser Visuals */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative w-full max-w-sm sm:max-w-md aspect-square flex items-center justify-center"
          >
            {/* Main Interactive Hologram Frame */}
            <div className="relative w-full h-full bg-[#141414] border border-[#222] rounded-2xl p-8 flex flex-col items-center justify-center text-center overflow-hidden group">
              {/* Corner lasers decorative */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#333]" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#333]" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#333]" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#333]" />

              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-grid-pattern opacity-30" />

              {/* High-quality display of Logo */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 p-8 rounded-xl bg-[#0D0D0D] border border-[#222] shadow-2xl flex flex-col items-center max-w-[280px]"
              >
                <img
                  id="hero-logo-img"
                  src="https://i.ibb.co/PG0dtJKf/APEX-13.png"
                  alt="APEXcraft Design Brandmark"
                  className="w-36 h-36 object-contain drop-shadow-[0_0_20px_rgba(255,87,34,0.3)] transition-all duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="mt-6 pt-4 border-t border-[#222] w-full text-center">
                  <div className="font-mono text-[9px] text-brand-cyan tracking-[0.25em] uppercase">
                    PROJETO AUTORAL
                  </div>
                  <div className="font-display font-bold text-lg text-white mt-1.5 tracking-tight">
                    APEXcraft Design
                  </div>
                </div>
              </motion.div>

              {/* Overlay Interactive Elements */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex justify-between text-[10px] font-mono text-gray-600 tracking-widest">
                <span>LAT: 8.0578° S</span>
                <span className="text-brand-cyan">PERNAMBUCO - PE</span>
                <span>LON: 34.8829° W</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
