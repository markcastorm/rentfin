import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <div className="w-full px-6 lg:px-12 py-20 lg:py-28">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          {/* Left Column - Navigation Links */}
          <div className="space-y-2 lg:space-y-3">
            <a 
              href="/sales-listings" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  Sales
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
            
            <a 
              href="/rentals" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  Rentals
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
            
            <a 
              href="/about-us" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  About us
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
            
            <a 
              href="/about-us#careers" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  Career
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
            
            <a 
              href="/services" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  Services
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
            
            <a 
              href="/contact" 
              className="group block overflow-hidden"
            >
              <div className="relative inline-block">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-tight leading-tight transition-transform duration-500 group-hover:translate-x-4">
                  Contacts
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
              </div>
            </a>
          </div>

          {/* Right Column - Contact Information */}
          <div className="flex flex-col justify-between space-y-12 lg:space-y-0">
            {/* Address - Top Right */}
            <div className="text-left lg:text-right">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/70 font-light leading-relaxed">
                BASED IN GSTAAD, SWITZERLAND
              </p>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/70 font-light leading-relaxed">
                GSCHWENDSTRASSE 2 CH
              </p>
            </div>

            {/* Phone and Email - Bottom Right */}
            <div className="text-left lg:text-right space-y-4">
              <a 
                href="tel:+41337484550" 
                className="group block"
              >
                <div className="relative inline-block">
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-tight leading-tight transition-all duration-500 group-hover:opacity-70">
                    +41 33 748 45 50
                  </span>
                  <div className="absolute bottom-0 left-0 lg:left-auto lg:right-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
              
              <a 
                href="mailto:info@gerax.ch" 
                className="group block"
              >
                <div className="relative inline-block">
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extralight tracking-tight leading-tight transition-all duration-500 group-hover:opacity-70">
                    info@gerax.ch
                  </span>
                  <div className="absolute bottom-0 left-0 lg:left-auto lg:right-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-white/20 mb-10"></div>

        {/* Bottom Footer - Meta Information */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Copyright and Credits */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 font-light">
              © 1970 - {currentYear} GERAX S.A
            </p>
            <a 
              href="https://www.visioned.ch/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              WEBSITE BY VISIONED
            </a>
          </div>

          {/* Links and Social Media */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a 
              href="/datenschutz" 
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              DATENSCHUTZ
            </a>
            <a 
              href="/impressum" 
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              IMPRESSUM
            </a>
            <a 
              href="https://www.youtube.com/channel/UCe63J9T8Qwln8xIQMB11EpQ/videos" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              YOUTUBE
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              FACEBOOK
            </a>
            <a 
              href="https://www.instagram.com/gerax_gstaad" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 font-light"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;