/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-cyan/30 selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* About Company Section */}
        <About />

        {/* Core Services Section */}
        <Services />

        {/* Portfolio Showcase Grid */}
        <Portfolio />

        {/* Official Contact and Location Info */}
        <Contact />

        {/* Sponsors Slider */}
        <Sponsors />
      </main>

      {/* Footer Branding Notes */}
      <Footer />
    </div>
  );
}

