/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, Zap, Award, Target } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      title: 'Sites Velozes & Responsivos',
      desc: 'Desenvolvemos códigos limpos e modernos, garantindo que seu site carregue instantaneamente e funcione de forma impecável em qualquer celular ou computador.',
      icon: ShieldCheck,
      color: 'text-brand-cyan'
    },
    {
      title: 'Branding & Design Autoral',
      desc: 'Nossos designers projetam logomarcas exclusivas e identidades visuais marcantes, expressando a essência única de cada negócio de forma memorável.',
      icon: Zap,
      color: 'text-brand-cyan'
    },
    {
      title: 'Apresentações que Vendem',
      desc: 'Criamos slides e pitch decks profissionais de alto impacto, diagramados de maneira estratégica para prender a atenção de investidores e clientes.',
      icon: Award,
      color: 'text-brand-cyan'
    },
    {
      title: 'Foco no Suporte Próximo',
      desc: 'Atendimento humanizado diretamente de Pernambuco para todo o Brasil. Você fala diretamente com quem planeja e executa seu projeto.',
      icon: Target,
      color: 'text-brand-cyan'
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-dark relative border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Pure text-based studio specifications & manifesto */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-xl border border-[#222] bg-[#141414] p-8 space-y-6 relative overflow-hidden"
            >
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none" />
              <div className="space-y-2">
                <span className="font-mono text-[10px] text-brand-cyan uppercase tracking-[0.25em] font-bold block">
                  MANIFESTO INTERNO
                </span>
                <h3 className="font-display font-black text-xl text-white tracking-tight uppercase">
                  O Padrão de Entrega ApexCraft
                </h3>
              </div>
              
              <p className="text-gray-400 text-xs font-sans font-light leading-relaxed">
                Nossa filosofia rejeita a padronização e o uso de templates genéricos pré-fabricados. Cada pixel, cada linha de código, cada slide diagramado e cada vetor de identidade visual são desenhados do zero sob rígido controle de excelência em nosso estúdio.
              </p>

              <div className="border-t border-[#222] pt-6 space-y-4 font-mono text-[11px] text-gray-400">
                <div className="flex justify-between items-center py-1 border-b border-[#222]/50">
                  <span className="text-gray-500 uppercase">ORIGEM</span>
                  <span className="text-white font-bold">PERNAMBUCO, PE</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#222]/50">
                  <span className="text-gray-500 uppercase">TECNOLOGIAS</span>
                  <span className="text-brand-cyan font-bold">REACT / NEXTJS / VITE</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#222]/50">
                  <span className="text-gray-500 uppercase">FORMATOS DE ENTREGA</span>
                  <span className="text-white font-bold">VETOR, FIGMA, CÓDIGO</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-500 uppercase">TIPO DE SOLUÇÃO</span>
                  <span className="text-white font-bold">PROJETOS 100% SOB MEDIDA</span>
                </div>
              </div>

              <div className="p-4 rounded bg-[#0D0D0D] border border-[#222] border-l-2 border-l-brand-cyan">
                <p className="font-mono text-[10px] text-gray-400 italic font-light leading-relaxed">
                  "A excelência digital não é um acidente; é sempre o resultado de esforço inteligente, design autoral e técnica rigorosa."
                </p>
                <span className="block text-right text-[8px] text-brand-cyan font-bold mt-2 tracking-widest uppercase">— CONSELHO DE QUALIDADE</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Copy about ApexCraft */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs text-brand-cyan uppercase tracking-[0.25em] font-bold block">
                CONHEÇA A APEXCRAFT DESIGN
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tighter leading-none">
                DESENVOLVEMOS PROJETOS DIGITAIS DE ALTO IMPACTO PARA <span className="text-brand-cyan">SUA MARCA BRILHAR</span>
              </h2>
              <p className="font-sans text-base text-gray-400 font-light leading-relaxed">
                Fundada com a proposta de redefinir o mercado de design e desenvolvimento web, a <strong>APEXcraft Design</strong> trabalha na intersecção entre a tecnologia de código de ponta, estética autoral e posicionamento de marca profissional.
              </p>
              <p className="font-sans text-base text-gray-400 font-light leading-relaxed">
                Seja para criar um site moderno que converte visitantes em clientes, estabelecer uma identidade visual sólida e sofisticada, desenhar uma nova logomarca exclusiva, ou diagramar slides impactantes para apresentações corporativas, nossa missão é entregar resultados digitais perfeitos.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 bg-[#141414] p-5 rounded-lg border border-[#222] hover:border-brand-cyan/20 transition-colors duration-300">
                  <div className="flex-shrink-0 mt-1">
                    <item.icon className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-sm text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
