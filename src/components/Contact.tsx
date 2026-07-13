/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Instagram, MapPin, Clock, ArrowUpRight, PhoneCall } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      id: 'whatsapp',
      title: 'WhatsApp Oficial',
      value: '+55 (85) 9773-5167',
      desc: 'Orçamentos rápidos, dúvidas e andamento de pedidos diretamente no seu celular.',
      linkText: 'Iniciar Conversa',
      linkUrl: 'https://wa.me/558597735167',
      icon: MessageSquare,
      color: 'border-[#222] hover:border-emerald-500/40 bg-transparent text-emerald-400',
      btnColor: 'bg-emerald-600 hover:bg-emerald-500 text-white'
    },
    {
      id: 'instagram',
      title: 'Nosso Instagram',
      value: '@apexcraft.design',
      desc: 'Inspire-se com fotos de projetos reais entregues diariamente e novidades de produção.',
      linkText: 'Seguir Perfil',
      linkUrl: 'https://www.instagram.com/apexcraft.design/',
      icon: Instagram,
      color: 'border-[#222] hover:border-brand-cyan/40 bg-transparent text-brand-cyan',
      btnColor: 'bg-white hover:bg-brand-cyan text-black'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0D0D0D] relative border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs text-brand-cyan uppercase tracking-[0.25em] font-bold block">
            ENTRE EM CONTATO
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tighter">
            VAMOS TIRAR SEU <span className="text-brand-cyan">PROJETO DO PAPEL?</span>
          </h2>
          <p className="font-sans text-base text-gray-400 font-light leading-relaxed">
            Fale com a nossa equipe comercial agora mesmo pelos canais oficiais. Estamos prontos para planejar sua comunicação visual ideal.
          </p>
        </div>

        {/* Bento Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Direct Action Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {contactDetails.map((channel) => (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col justify-between p-8 rounded-xl border ${channel.color} transition-all duration-300 shadow-xl bg-[#141414]`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-[#0D0D0D] border border-[#222] rounded-lg flex-shrink-0">
                      <channel.icon className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <span className="font-mono text-[9px] tracking-widest text-gray-500 uppercase">CANAL VERIFICADO</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-white text-lg tracking-tight uppercase">
                      {channel.title}
                    </h3>
                    <p className="font-mono font-bold text-base text-white/95">
                      {channel.value}
                    </p>
                    <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                      {channel.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#222]">
                  <a
                    href={channel.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 font-mono font-bold py-3.5 px-6 rounded-full uppercase text-xs tracking-widest transition-all duration-300 transform hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: channel.id === 'whatsapp' ? '#ffffff' : '#00ffff',
                      color: '#000000'
                    }}
                  >
                    <span>{channel.linkText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Location & Hour Card Info */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#141414] border border-[#222] p-8 rounded-xl space-y-8 shadow-xl">
            <div className="space-y-6">
              <span className="font-mono text-[10px] text-brand-cyan tracking-widest uppercase block font-bold">
                INFORMAÇÕES ÚTEIS
              </span>
              
              {/* Address detail */}
              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-lg bg-[#0D0D0D] border border-[#222] text-brand-cyan">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white tracking-tight uppercase">Localização</h4>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                    Pernambuco, Brasil<br />
                    Atendimento online para todo o estado e remessas nacionais via transportadoras parceiras.
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-lg bg-[#0D0D0D] border border-[#222] text-brand-cyan">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white tracking-tight uppercase">Funcionamento</h4>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                    <strong>Segunda a Sexta:</strong> 08h às 18h<br />
                    <strong>Sábado:</strong> 08h às 13h<br />
                    <span className="text-brand-cyan text-[10px] font-mono tracking-wider block mt-1.5 font-bold">DÚVIDAS RETORNADAS EM ATÉ 1 HORA</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Micro branding card proof */}
            <div className="pt-6 border-t border-[#222] bg-[#0D0D0D] -mx-8 -mb-8 p-8 rounded-b-xl">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.ibb.co/PG0dtJKf/APEX-13.png"
                  alt="APEX Logo Mini"
                  className="w-10 h-10 object-contain rounded-md"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-0.5">
                  <div className="font-display font-black text-xs text-white tracking-wider uppercase">APEXCRAFT DESIGN</div>
                  <div className="font-mono text-[9px] text-gray-500">QUALIDADE MÁXIMA COMPROVADA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
