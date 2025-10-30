import React, { useState, useRef } from 'react';

// Data for the gallery cards with multiple images per category
const cardsData = [
  {
    title: 'GARDEN',
    images: [
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/6772293285f9b41aef9eb9c3_66cd99e5b3209bba75508881_GARDEN-10-TONIA.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/6772274725aa75f901a5a393_66a2305964e8b9ea39f14b4f_13card-mea-suna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67722868bfbf5b291fbe8921_66a23059f92ae695cabf6e8d_1card-mea-suna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/677228a683ae6bc4a1f8d629_66a2305942c0ec54d25578e_4card-mea-suna.webp'
    ],
    description: 'Explore our lush garden, spanning four terraces and flourishing with over 4,000 evergreen and colorful plants year-round. Unwind under bougainvillea pergolas with hammocks and sun loungers.'
  },
  {
    title: 'POOL',
    images: [
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/677229aa296a1a6e8db21813_66a2305a87f2e0eeede61a6d_2card-mea-suna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/677229dbd488bf6feb1ec5ab_66a2305a5902f66cb4ed8591_3card-mea-suna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66a23059170aa49ebf29375d_5card-mea-suna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67722a76d488bf6feb1f1eae_66cdd082323c3f213d6d2bf7_card-pool1.webp'
    ],
    description: 'Enjoy our heated infinity pool with soothing massage jets and a counter-current system for long-distance swimming. Relax in the pool lounge or on the sundeck with six comfortable loungers.'
  },
  {
    title: 'SCENERY',
    images: [
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66acee55343422b88c8f8e2b_5measuna.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67722b446a711b1564023209_66d0784192fdf777c9d6d064_card-scenery2.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67722c41b2f1d4728d37827e_66d07ae8365b8605ddc1d202_card-scenery3.webp',
      'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67722bb2a659bd4b34df50c8_66a22d018f3f7db374d08b4e_5mea-suna.webp'
    ],
    description: 'The terraced architecture of Mea Suna Madeira and its lush gardens seamlessly blend the property into the surrounding nature. It offers stunning views of the steep, rocky coastline and gorgeous vistas.'
  }
];

// Reusable Card Component with Swiper and Custom Cursor
const GalleryCard = ({ title, images, description, isCenter }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0, isLeft: true });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const isLeft = x < rect.width / 2;
    
    setCursorPosition({ x, y, isLeft });
  };

  const handleImageClick = () => {
    if (cursorPosition.isLeft) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    } else {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % images.length
      );
    }
  };

  return (
    // This container applies the vertical offset for the center card
    <div
      className={`w-full md:w-1/3 flex-shrink-0`}
      style={isCenter ? { transform: 'translateY(80px)' } : {}}
    >
      <div 
        ref={cardRef}
        className="relative h-[600.8px] group overflow-hidden"
        style={{ width: '399.73px', cursor: 'none' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onClick={handleImageClick}
      >
        {/* Custom Cursor */}
        {isHovering && (
          <div 
            className="absolute z-50 pointer-events-none"
            style={{ 
              left: `${cursorPosition.x}px`, 
              top: `${cursorPosition.y}px`,
              transform: 'translate(-50%, -50%)',
              willChange: 'left, top'
            }}
          >
            <div className={`w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-transform duration-200 ${cursorPosition.isLeft ? 'rotate-180' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        )}
        
        {/* Image Container with Swiper */}
        <div className="relative w-full h-full">
          {images.map((image, index) => (
            <div
              key={index}
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out"
              style={{ 
                backgroundImage: `url(${image})`,
                opacity: index === currentImageIndex ? 1 : 0
              }}
            />
          ))}
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 group-hover:bg-black/40"></div>

        {/* Content Container */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end text-white pointer-events-none">
          
          <h3
            className="text-6xl tracking-wider transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:-translate-y-10"
            style={{ fontFamily: 'serif' }}
          >
            {title}
          </h3>

          <div className="absolute bottom-8 left-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
            <h3 className="text-6xl tracking-wider mb-4" style={{ fontFamily: 'serif' }}>{title}</h3>
            <p className="text-white/90 leading-relaxed mb-6 text-sm">
              {description}
            </p>
            <div className="flex items-center space-x-2">
              {images.map((_, index) => (
                <span 
                  key={index} 
                  className={`block h-0.5 transition-all duration-300 ${index === currentImageIndex ? 'w-6 bg-white' : 'w-3 bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Component with Split Background
const ExploreGallery = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-3/4 bg-[#0B0F19]" />
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-white" />
      
      <div className="relative z-10 container mx-auto px-6 py-24 flex flex-col items-center h-full">
        
        <div className="text-center mb-16 text-white max-w-4xl">
          <h2 
            className="text-6xl md:text-7xl tracking-[0.2em] uppercase" 
            style={{ fontFamily: 'serif', fontWeight: 300 }}
          >
            Your Panoramic Oasis Awaits
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Relax amidst lush coastal gardens and a panoramic infinity pool, surrounded by stunning natural beauty.
          </p>
          <a 
            href="/gallery" 
            className="inline-block mt-8 px-8 py-3 border border-white/50 text-white/80 uppercase tracking-[0.2em] text-xs font-medium hover:bg-white hover:text-black transition-all duration-300"
          >
            Explore Gallery
          </a>
        </div>

        {/* Cards Container - Reduced spacing between cards */}
        <div className="flex flex-col md:flex-row justify-center w-full space-y-8 md:space-y-0 md:-space-x-8">
          {cardsData.map((card, index) => (
            <GalleryCard 
              key={card.title}
              {...card}
              isCenter={index === 1} // This prop creates the staggered layout
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreGallery;