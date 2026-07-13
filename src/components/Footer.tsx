/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, MessageSquare, ArrowUp, Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-[#0D0D0D] border-t border-[#222] pt-20 pb-10 text-gray-400 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#222]">
          {/* Main Info */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="https://i.ibb.co/PG0dtJKf/APEX-13.png"
                alt="APEX Logo Footer"
                className="w-9 h-9 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-display font-black text-xl text-white tracking-widest uppercase">
                APEX<span className="text-brand-cyan">CRAFT</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-light">
              O mais alto padrão de acabamento em corte a laser, comunicação visual, LED neon flexível e displays customizados sob medida. Do Ceará para todo o Brasil.
            </p>
          </div>

          {/* Quick Menu */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-brand-cyan font-bold">
              NAVEGAÇÃO
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-mono">
              <a href="#home" className="hover:text-brand-cyan transition-colors">Início</a>
              <a href="#about" className="hover:text-brand-cyan transition-colors">Sobre Nós</a>
              <a href="#services" className="hover:text-brand-cyan transition-colors">Serviços</a>
              <a href="#portfolio" className="hover:text-brand-cyan transition-colors">Portfólio</a>
              <a href="#calculator" className="hover:text-brand-cyan transition-colors">Simulador</a>
              <a href="#contact" className="hover:text-brand-cyan transition-colors">Contato</a>
            </div>
          </div>

          {/* Social Links & Back To Top */}
          <div className="md:col-span-4 space-y-6 flex flex-col md:items-end justify-between">
            <div className="space-y-3 text-left md:text-right w-full">
              <h4 className="font-mono text-xs uppercase tracking-widest text-brand-cyan font-bold">
                SIGA AS NOVIDADES
              </h4>
              <div className="flex gap-3 justify-start md:justify-end">
                <a
                  href="https://www.instagram.com/apexcraft.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-transparent border border-[#222] hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:scale-105 transition-all"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/558597735167"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-transparent border border-[#222] hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:scale-105 transition-all"
                  title="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Back to top button */}
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-2 font-mono text-[10px] text-gray-400 hover:text-brand-cyan border border-[#222] hover:border-brand-cyan/40 px-4 py-2 rounded-full bg-transparent transition-all cursor-pointer tracking-widest font-bold"
            >
              <span>VOLTAR AO TOPO</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-brand-cyan" />
            <span>&copy; {currentYear} APEXCRAFT DESIGN. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6">
            <span>PERNAMBUCO</span>
            <span>CNPJ SOB CONSULTA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
