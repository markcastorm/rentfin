import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const menuItems = [
    { name: 'PROPERTY SELECTION', href: '/properties' },
    { name: 'DIRECTIONS', href: '/directions' },
    { name: 'DEVELOPERS', href: '/developers' },
    { name: 'EVENTS', href: '/events' },
    { name: 'SERVICES', href: '/services' },
    { name: 'PUBLICATIONS', href: '/publications' },
    { name: 'ABOUT US', href: '/about' },
    { name: 'CONTACTS', href: '/contacts' },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isMenuOpen 
            ? 'bg-transparent' 
            : isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Company Name - Left Side */}
            <div className="flex items-center space-x-3">
              <a href="/" className="flex items-center space-x-3">
                {/* Logo */}
                <div className={`w-12 h-12 flex items-center justify-center rounded transition-colors duration-300 ${
                  isMenuOpen ? 'bg-white' : 'bg-black'
                }`}>
                  <span className={`font-bold text-xl transition-colors duration-300 ${
                    isMenuOpen ? 'text-black' : 'text-white'
                  }`}>RF</span>
                </div>
                {/* Company Name */}
                <div className="flex flex-col">
                  <span className={`text-xl font-semibold tracking-tight transition-colors duration-300 ${
                    isMenuOpen ? 'text-white' : isScrolled ? 'text-gray-900' : 'text-white'
                  }`}>
                    Rentfin
                  </span>
                  <span className={`text-xs tracking-wider transition-colors duration-300 ${
                    isMenuOpen ? 'text-white/80' : isScrolled ? 'text-gray-600' : 'text-white/80'
                  }`}>
                    ENTERPRISE
                  </span>
                </div>
              </a>
            </div>

            {/* Icons and Menu - Right Side */}
            <div className="flex items-center space-x-5">
              {/* Search Icon */}
              <button
                className={`p-2 transition-colors duration-300 hover:opacity-70 ${
                  isMenuOpen ? 'text-white' : isScrolled ? 'text-gray-900' : 'text-white'
                }`}
                aria-label="Search"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.875 18.75C15.2242 18.75 18.75 15.2242 18.75 10.875C18.75 6.52576 15.2242 3 10.875 3C6.52576 3 3 6.52576 3 10.875C3 15.2242 6.52576 18.75 10.875 18.75Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.4438 16.4434L21.0001 20.9996"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Phone Icon */}
              <button
                className={`p-2 transition-colors duration-300 hover:opacity-70 ${
                  isMenuOpen ? 'text-white' : isScrolled ? 'text-gray-900' : 'text-white'
                }`}
                aria-label="Phone"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.67187 11.6998C9.44364 13.2935 10.7324 14.579 12.3281 15.3467C12.4458 15.4024 12.576 15.4265 12.7059 15.4167C12.8358 15.4068 12.9608 15.3633 13.0687 15.2904L15.4125 13.7248C15.516 13.6546 15.6357 13.6117 15.7603 13.6002C15.8849 13.5887 16.0104 13.609 16.125 13.6592L20.5125 15.5435C20.6625 15.6059 20.7877 15.7159 20.869 15.8565C20.9504 15.9971 20.9832 16.1606 20.9625 16.3217C20.8234 17.407 20.2937 18.4046 19.4723 19.1276C18.6509 19.8506 17.5943 20.2495 16.5 20.2498C13.1185 20.2498 9.87548 18.9065 7.48439 16.5154C5.0933 14.1243 3.75 10.8813 3.75 7.49979C3.75025 6.40553 4.1492 5.34886 4.87221 4.5275C5.59522 3.70613 6.59274 3.17635 7.67812 3.03729C7.83922 3.01659 8.00266 3.04943 8.14326 3.13074C8.28386 3.21206 8.39384 3.33733 8.45625 3.48729L10.3406 7.88416C10.3896 7.99699 10.4101 8.12013 10.4003 8.24275C10.3905 8.36537 10.3507 8.48369 10.2844 8.58729L8.71875 10.9685C8.64905 11.0762 8.60814 11.2 8.59993 11.328C8.59172 11.4561 8.61649 11.5841 8.67187 11.6998Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* World/Globe Icon */}
              <button
                className={`p-2 transition-colors duration-300 hover:opacity-70 ${
                  isMenuOpen ? 'text-white' : isScrolled ? 'text-gray-900' : 'text-white'
                }`}
                aria-label="Language"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 12h18M12 3c2.5 2.5 4 6.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-6.5-4-9s1.5-6.5 4-9z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Hamburger Menu Button - Black Background */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`relative w-12 h-12 flex flex-col items-center justify-center space-y-1.5 transition-all duration-300 rounded ${
                  isMenuOpen ? 'bg-white hover:bg-gray-200' : 'bg-black hover:bg-gray-800'
                }`}
                aria-label="Menu"
              >
                <span
                  className={`block w-6 h-0.5 transform transition-all duration-300 ${
                    isMenuOpen 
                      ? 'rotate-45 translate-y-2 bg-black' 
                      : 'bg-white'
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 transition-all duration-300 ${
                    isMenuOpen 
                      ? 'opacity-0 bg-black' 
                      : 'opacity-100 bg-white'
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 transform transition-all duration-300 ${
                    isMenuOpen 
                      ? '-rotate-45 -translate-y-2 bg-black' 
                      : 'bg-white'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Dark Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-700 ease-in-out ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.98) 0%, rgba(5, 5, 5, 0.98) 100%)',
        }}
      >
        <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
          {/* Left Side - Services Categories */}
          <div
            className="absolute left-16 top-1/2 -translate-y-1/2 z-10"
            style={{
              animation: isMenuOpen
                ? 'fadeInLeft 1s ease-out 0.3s both'
                : 'none',
            }}
          >
            <div className="space-y-8">
              <a href="/rentals" className="group block overflow-hidden">
                <div className="relative inline-block">
                  <h2 className="text-6xl md:text-7xl lg:text-8xl font-light text-white leading-tight transition-transform duration-500 group-hover:translate-x-4">
                    Rentals
                  </h2>
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
              <a href="/sales" className="group block overflow-hidden">
                <div className="relative inline-block">
                  <h2 className="text-6xl md:text-7xl lg:text-8xl font-light text-white leading-tight transition-transform duration-500 group-hover:translate-x-4">
                    Sales
                  </h2>
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
              <a href="/services" className="group block overflow-hidden">
                <div className="relative inline-block">
                  <h2 className="text-6xl md:text-7xl lg:text-8xl font-light text-white leading-tight transition-transform duration-500 group-hover:translate-x-4">
                    Services
                  </h2>
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
            </div>
          </div>

          {/* Center - Circular Design with Decorative Image */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative">
              {/* Outer Circle */}
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full border-2 border-white/20 flex items-center justify-center">
                {/* Inner Circle with Image */}
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Mountain landscape"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Information */}
          <div
            className="absolute right-16 top-1/2 -translate-y-1/2 z-10 text-right"
            style={{
              animation: isMenuOpen
                ? 'fadeInRight 1s ease-out 0.3s both'
                : 'none',
            }}
          >
            <div className="space-y-4">
              <p className="text-3xl md:text-4xl lg:text-5xl font-light text-white">
                +41 33 748 45 50
              </p>
              <p className="text-2xl md:text-3xl lg:text-4xl font-light text-white">
                info@gerax.ch
              </p>
              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-sm text-white/80 uppercase tracking-wider">
                  BASED IN GSTAAD, SWITZERLAND
                </p>
                <p className="text-sm text-white/80 uppercase tracking-wider">
                  GSCHWENDSTRASSE 2 CH
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Center - About & Contacts Links */}
          <div
            className="absolute bottom-16 left-0 right-0 z-10 flex justify-center"
            style={{
              animation: isMenuOpen
                ? 'fadeInUp 1s ease-out 0.5s both'
                : 'none',
            }}
          >
            <div className="flex items-center justify-center space-x-4 text-white">
              <a href="/about" className="group">
                <div className="relative inline-block">
                  <span className="text-2xl md:text-3xl font-light transition-transform duration-500 group-hover:translate-x-1">
                    About us
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
              <span className="text-2xl md:text-3xl font-light text-white/50">·</span>
              <a href="/contacts" className="group">
                <div className="relative inline-block">
                  <span className="text-2xl md:text-3xl font-light transition-transform duration-500 group-hover:translate-x-1">
                    Contacts
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full"></div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframe Animations */}
      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(-50%);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(-50%);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;