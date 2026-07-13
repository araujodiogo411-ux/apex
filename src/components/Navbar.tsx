/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre Nós', href: '#about' },
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#222] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <a href="#home" className="flex items-center gap-2.5">
              <img
                id="navbar-logo"
                src="https://i.ibb.co/PG0dtJKf/APEX-13.png"
                alt="APEXcraft Design Logo"
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-display font-black text-xl tracking-[0.1em] text-white">
                APEX<span className="text-brand-cyan">CRAFT</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.instagram.com/apexcraft.design/"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-insta-btn"
              className="p-2 text-gray-400 hover:text-brand-cyan transition-colors"
              title="Siga no Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/558597735167"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-btn"
              className="flex items-center gap-2 bg-brand-cyan hover:bg-white text-white hover:text-black font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-300"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://wa.me/558597735167"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-brand-cyan hover:text-white transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#141414] focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#222]"
          >
            <div className="px-3 pt-2 pb-6 space-y-1 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-md font-mono text-xs uppercase tracking-widest text-gray-400 hover:text-brand-cyan hover:bg-[#141414] transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 pb-2 border-t border-[#222] px-3 flex items-center justify-between gap-4">
                <a
                  href="https://www.instagram.com/apexcraft.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-brand-cyan text-xs font-mono tracking-wider"
                >
                  <Instagram className="w-4 h-4 text-brand-cyan" />
                  @apexcraft.design
                </a>
                <a
                  href="https://wa.me/558597735167"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-brand-cyan text-white font-mono text-[10px] uppercase tracking-widest px-4 py-2 rounded-full transition-all"
                >
                  <MessageSquare className="w-3 h-3" />
                  Zap
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
