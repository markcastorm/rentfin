import React, { useState, useEffect } from 'react';

// Array of images for the carousel
const carouselImages = [
  'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/666b1dc862319423055bc33b_17ph.jpg',
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1920&q=80',
];

const Intro = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#0B0F19] py-20 md:py-32 text-white">
      <div className="container mx-auto px-6 flex flex-col items-center">
        
        {/* Text Content */}
        <div className="text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-thin" style={{ fontFamily: 'serif' }}>
            Far From Ordinary,<br/>Close To Perfect!
          </h2>
          <p className="mt-6 text-base md:text-lg text-white/80 leading-relaxed">
            Mea Suna Madeira stands for extravagance of its own. Nestled along Madeira's green coastline, 
            this place of calm and relaxation offers extraordinary amenities. From a world-class golf 
            simulator to unparalleled wellness and inspiring workspaces, everything you desire is here.
          </p>
        </div>

        {/* Image and Decorative Background Container */}
        <div className="relative mt-16 md:mt-24 w-full max-w-4xl h-[300px] md:h-[500px]">
          
          {/* Decorative blurred shape in the background */}
          <div 
            className="absolute inset-x-[-3rem] inset-y-[-2rem] bg-[#D1B763] opacity-30 blur-3xl"
            style={{ borderRadius: '60% 40% 30% 70% / 70% 30% 70% 30%' }}
          ></div>
          
          {/* Rectangular Image Carousel in the foreground */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
            {carouselImages.map((src, index) => (
              <div
                key={src}
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out"
                style={{
                  backgroundImage: `url(${src})`,
                  opacity: index === currentIndex ? 1 : 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;