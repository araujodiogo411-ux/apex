/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export default function Sponsors() {
  const mainSponsor = {
    url: 'https://i.ibb.co/23pWCKWT/Chat-GPT-Image-9-de-jul-de-2026-17-05-30.png',
    alt: 'ChatGPT Sponsor Image',
  };

  const otherSponsors = [
    {
      url: 'https://i.ibb.co/hFnvWtDJ/Copilot-20260712-233629.png',
      alt: 'Copilot Partner Image 1',
    },
    {
      url: 'https://i.ibb.co/nsmmFRcR/Copilot-20260713-131408.png',
      alt: 'Copilot Partner Image 2',
    },
    {
      url: 'https://i.ibb.co/J8d35pX/Copilot-20260713-131850.png',
      alt: 'Copilot Partner Image 3',
    },
  ];

  // Combine list of sponsors
  const allSponsors = [mainSponsor, ...otherSponsors];

  // Double the items for a seamless infinite loop in the CSS marquee
  const marqueeItems = [...allSponsors, ...allSponsors, ...allSponsors, ...allSponsors];

  return (
    <section id="sponsors" className="py-16 bg-[#0D0D0D] border-t border-[#222] overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-bold block">
          APOIO & PARCERIAS
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tighter mt-1 uppercase">
          PATROCÍNIO
        </h2>
      </div>

      {/* Sliding Track */}
      <div className="relative w-full overflow-hidden py-4 bg-[#141414]/40 border-y border-[#222]/60 flex">
        {/* Gradient overlays for high-end look */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 sm:gap-20">
          {marqueeItems.map((sponsor, index) => (
            <div
              key={index}
              className="inline-flex items-center justify-center flex-shrink-0"
            >
              <img
                src={sponsor.url}
                alt={sponsor.alt}
                referrerPolicy="no-referrer"
                className="h-12 sm:h-16 w-auto object-contain max-w-[180px] transition-all duration-500 hover:scale-105 filter brightness-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
