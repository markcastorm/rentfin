import React, { useState, useEffect } from 'react';

const images = [
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1570129477492-45c003d976b4?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1920&q=80'
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Image Background Slideshow */}
      <div className="absolute top-0 left-0 w-full h-full">
        {images.map((src, index) => (
          <div
            key={src}
            className={`absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${src})` }}
          >
            {/* Ken Burns Effect */}
            <div
              className={`w-full h-full transform transition-transform duration-[7000ms] ease-in-out ${
                index === currentImageIndex ? 'scale-110' : 'scale-100'
              }`}
               style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            ></div>
          </div>
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
      
      {/* NEW: Bottom Fade Gradient for blending */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#0B0F19] to-transparent"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-light tracking-wider uppercase animate-fadeInDown">
          Madeira's Hidden Paradise
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto animate-fadeInUp">
          Immerse yourself in the serene oasis of Mea Suna Madeira, where comfort and style coexist in perfect harmony.
        </p>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-white rounded-full animate-scroll-bounce"></div>
        </div>
        <span className="mt-2 text-sm tracking-widest">SCROLL DOWN</span>
      </div>

      {/* Keyframe Animations */}
      <style jsx>{`
        @keyframes scroll-bounce {
          0%, 100% {
            transform: translateY(-50%);
            opacity: 1;
          }
          50% {
            transform: translateY(50%);
            opacity: 0.5;
          }
        }
        .animate-scroll-bounce {
          animation: scroll-bounce 2s infinite;
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInDown {
          animation: fadeInDown 1.5s ease-out forwards;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1.5s ease-out 0.5s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;