import React, { useRef, useState, useEffect } from 'react';

// --- Data for the sections ---
const sections = [
  {
    title: 'Explore Our Home',
    description: 'From the moment you step into the expansive living area, you\'ll be immersed in the awe-inspiring sea views that define every room. The beautifully appointed sitting areas, elegant dining spaces, and inviting bedrooms create a refined and welcoming ambiance.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/6772267a4bd82402aefc2dce_66aa5fa35888f9152de4b0fc_16mea-suna-p-1600.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/677226d6cc8529fcb623034f_66a7f22615577a1514d40ab0_6ms-scroll.webp',
    },
    isIntro: true
  },
  {
    title: 'Living Space',
    description: 'Immerse yourself in the finest comfort of our spacious living area. Relax by the fireplace, unwind on the plush sofa or stay productive in the serene study room.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66a22d013c896da928403af4_2mea-suna.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66a22f4c7908055f63acb138_11mea-suna.webp',
    },
    layout: 'overlapping-left'
  },
  {
    title: 'Dining Area',
    description: 'Enjoy culinary delights in the elegant dining area with its generous indoor table and poolside terrace seating. Prepare meals in the large kitchen for a perfect dining experience.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66c74a8ddf429ca8b7125453_SCHLAFZIMMER-12.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66acee54b83318b445812724_6measuna.webp',
    },
    layout: 'split-diagonal'
  },
  {
    title: 'Bedrooms',
    description: 'Wake up to breathtaking ocean views in one of our three stylish bedrooms. Enjoy the rising and setting sun from your balcony, and embrace the calming sounds of the ocean waves.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66c74a9081265555b69cdab9_SCHLAFZIMMER-74.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67867a7b004cb1f2fc5fe587_bathroom_1024px.webp',
    },
    layout: 'stacked-offset'
  },
  {
    title: 'Bathroom',
    description: 'Indulge in our spa-like bathrooms featuring premium fixtures, soaking tubs, and rain showers. Every detail has been carefully considered to create your personal sanctuary of relaxation.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/67867a7b004cb1f2fc5fe587_bathroom_1024px.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66c74a9081265555b69cdab9_SCHLAFZIMMER-74.webp',
    },
    layout: 'asymmetric-grid'
  },
  {
    title: 'Outdoor Terrace',
    description: 'Step outside to your private terrace where panoramic ocean views meet al fresco dining. Perfect for sunset cocktails or morning coffee while listening to the gentle waves.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66a22f4c7908055f63acb138_11mea-suna.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66a22d013c896da928403af4_2mea-suna.webp',
    },
    layout: 'overlapping-right'
  },
  {
    title: 'Pool & Garden',
    description: 'Discover your private oasis with an infinity pool merging seamlessly with the ocean horizon. Surrounded by lush tropical gardens, it\'s the perfect retreat for ultimate relaxation.',
    images: {
      main: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66acee54b83318b445812724_6measuna.webp',
      secondary: 'https://cdn.prod.website-files.com/66571619d0ab300c2bfd7b71/66c74a8ddf429ca8b7125453_SCHLAFZIMMER-12.webp',
    },
    layout: 'large-feature'
  }
];

// --- Layout Components ---
const OverlappingLeftLayout = ({ section }) => (
  <div className="relative w-full h-full flex items-center justify-center px-8 md:px-16">
    <div className="absolute left-[8%] top-1/2 -translate-y-1/2 w-[45%] h-[65%] z-20">
      <img 
        src={section.images.main} 
        alt={section.title} 
        className="w-full h-full object-cover shadow-2xl"
      />
    </div>
    <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[35%] h-[50%] z-10">
      <img 
        src={section.images.secondary} 
        alt={section.title} 
        className="w-full h-full object-cover shadow-xl opacity-90"
      />
    </div>
    <div className="absolute right-[8%] top-1/2 -translate-y-1/2 max-w-sm z-30 bg-white/95 backdrop-blur-sm p-8 shadow-lg">
      <h3 className="text-4xl md:text-5xl font-thin mb-4" style={{ fontFamily: 'serif' }}>
        {section.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{section.description}</p>
      <div className="w-16 h-px bg-gray-400 mt-6"></div>
    </div>
  </div>
);

const SplitDiagonalLayout = ({ section }) => (
  <div className="relative w-full h-full flex items-center px-8 md:px-16">
    <div className="w-1/2 h-full flex items-center justify-center pr-8">
      <div className="max-w-md">
        <h3 className="text-5xl md:text-6xl font-thin mb-6" style={{ fontFamily: 'serif' }}>
          {section.title}
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6">{section.description}</p>
        <div className="w-20 h-px bg-gray-400"></div>
      </div>
    </div>
    <div className="w-1/2 h-full relative">
      <div className="absolute top-[5%] left-0 w-[85%] h-[55%] transform rotate-2">
        <img 
          src={section.images.main} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-2xl"
        />
      </div>
      <div className="absolute bottom-[8%] right-0 w-[70%] h-[48%] transform -rotate-1">
        <img 
          src={section.images.secondary} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-xl"
        />
      </div>
    </div>
  </div>
);

const StackedOffsetLayout = ({ section }) => (
  <div className="relative w-full h-full grid grid-cols-1 md:grid-cols-2 gap-12 px-8 md:px-16 items-center">
    <div className="relative h-[80%] w-full">
      <div className="absolute top-0 left-[5%] w-[75%] h-[60%] z-10">
        <img 
          src={section.images.main} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-2xl"
        />
      </div>
      <div className="absolute bottom-0 right-[5%] w-[65%] h-[55%] z-20 border-8 border-white">
        <img 
          src={section.images.secondary} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-xl"
        />
      </div>
    </div>
    <div className="max-w-md mx-auto">
      <div className="inline-block px-4 py-1 border border-gray-300 text-xs tracking-widest uppercase text-gray-500 mb-4">
        Luxury Living
      </div>
      <h3 className="text-5xl md:text-7xl font-thin mb-6" style={{ fontFamily: 'serif' }}>
        {section.title}
      </h3>
      <p className="text-gray-600 leading-relaxed text-lg">{section.description}</p>
    </div>
  </div>
);

const AsymmetricGridLayout = ({ section }) => (
  <div className="relative w-full h-full px-8 md:px-16 flex items-center">
    <div className="w-full h-[85%] grid grid-cols-12 grid-rows-12 gap-4">
      {/* Text area */}
      <div className="col-span-5 row-span-6 flex flex-col justify-center p-8 bg-gray-50">
        <h3 className="text-4xl md:text-6xl font-thin mb-4" style={{ fontFamily: 'serif' }}>
          {section.title}
        </h3>
        <p className="text-gray-600 leading-relaxed">{section.description}</p>
        <div className="flex items-center mt-6 space-x-3">
          <div className="w-12 h-px bg-gray-400"></div>
          <span className="text-xs tracking-widest uppercase text-gray-500">Premium Details</span>
        </div>
      </div>
      
      {/* Large image */}
      <div className="col-span-7 row-span-9 row-start-1">
        <img 
          src={section.images.main} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-xl"
        />
      </div>
      
      {/* Small image */}
      <div className="col-span-5 row-span-6 row-start-7">
        <img 
          src={section.images.secondary} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-lg"
        />
      </div>
    </div>
  </div>
);

const OverlappingRightLayout = ({ section }) => (
  <div className="relative w-full h-full flex items-center justify-center px-8 md:px-16">
    <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[48%] h-[70%] z-20">
      <img 
        src={section.images.main} 
        alt={section.title} 
        className="w-full h-full object-cover shadow-2xl"
      />
    </div>
    <div className="absolute left-[12%] top-[35%] w-[38%] h-[45%] z-10">
      <img 
        src={section.images.secondary} 
        alt={section.title} 
        className="w-full h-full object-cover shadow-xl opacity-95"
      />
    </div>
    <div className="absolute left-[8%] top-[18%] max-w-md z-30 bg-white/95 backdrop-blur-sm p-10 shadow-lg">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-1 h-12 bg-gray-800"></div>
        <span className="text-xs uppercase tracking-widest text-gray-500">Outdoor Living</span>
      </div>
      <h3 className="text-4xl md:text-5xl font-thin mb-4" style={{ fontFamily: 'serif' }}>
        {section.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{section.description}</p>
    </div>
  </div>
);

const LargeFeatureLayout = ({ section }) => (
  <div className="relative w-full h-full px-8 md:px-16 flex items-center">
    <div className="w-full h-[85%] relative">
      {/* Main large image */}
      <div className="absolute inset-0 w-[75%] h-full mx-auto">
        <img 
          src={section.images.main} 
          alt={section.title} 
          className="w-full h-full object-cover shadow-2xl"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>
      
      {/* Small accent image */}
      <div className="absolute bottom-[8%] left-[5%] w-[28%] h-[35%] z-10 border-4 border-white shadow-xl">
        <img 
          src={section.images.secondary} 
          alt={section.title} 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Text overlay */}
      <div className="absolute bottom-[12%] right-[8%] max-w-lg z-10 text-right">
        <h3 className="text-5xl md:text-7xl font-thin mb-4 text-white drop-shadow-lg" style={{ fontFamily: 'serif' }}>
          {section.title}
        </h3>
        <p className="text-white/90 leading-relaxed text-lg drop-shadow-md backdrop-blur-sm bg-black/20 p-4">
          {section.description}
        </p>
      </div>
    </div>
  </div>
);

// --- Main Component ---
const Explore = () => {
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const exploreAreaRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isHoveringExplore, setIsHoveringExplore] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScrollLeft, setMaxScrollLeft] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const cursorTargetRef = useRef({ x: 0, y: 0 });
  const cursorAnimationRef = useRef(null);

  // Calculate max scroll position
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      setMaxScrollLeft(container.scrollWidth - container.clientWidth);
    }
  }, []);

  // Smooth cursor animation with RAF
  const animateCursor = React.useCallback(() => {
    setCursorPos(prev => {
      const target = cursorTargetRef.current;
      const dx = target.x - prev.x;
      const dy = target.y - prev.y;
      
      // Smoother easing for cursor (higher = more responsive)
      const easing = 0.25;
      
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        cursorAnimationRef.current = requestAnimationFrame(animateCursor);
        return {
          x: prev.x + dx * easing,
          y: prev.y + dy * easing
        };
      } else {
        cursorAnimationRef.current = null;
        return target;
      }
    });
  }, []);

  // Track cursor position with smooth animation
  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorTargetRef.current = { x: e.clientX, y: e.clientY };
      
      // Start animation if not running
      if (!cursorAnimationRef.current && isHoveringExplore) {
        cursorAnimationRef.current = requestAnimationFrame(animateCursor);
      }
    };

    if (isHoveringExplore) {
      document.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (cursorAnimationRef.current) {
        cancelAnimationFrame(cursorAnimationRef.current);
        cursorAnimationRef.current = null;
      }
    };
  }, [isHoveringExplore, animateCursor]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Smooth scroll state
  const scrollAnimationRef = useRef(null);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const lastScrollTimeRef = useRef(0);

  // Handle wheel events with smooth interpolation - wrapped in useCallback
  const handleWheel = React.useCallback((e) => {
    if (isInView && isHoveringExplore && scrollContainerRef.current && maxScrollLeft > 0) {
      const currentScrollLeft = scrollContainerRef.current.scrollLeft;
      
      // Improved boundary detection with larger buffer
      const scrollBuffer = 10;
      const isAtEnd = currentScrollLeft >= maxScrollLeft - scrollBuffer;
      const isAtStart = currentScrollLeft <= scrollBuffer;
      
      // Check if we're trying to scroll beyond boundaries
      const scrollingPastEnd = isAtEnd && e.deltaY > 0;
      const scrollingPastStart = isAtStart && e.deltaY < 0;
      
      // Allow normal page scroll at boundaries
      if (scrollingPastEnd || scrollingPastStart) {
        // Cancel any ongoing animation to prevent interference
        if (scrollAnimationRef.current) {
          cancelAnimationFrame(scrollAnimationRef.current);
          scrollAnimationRef.current = null;
        }
        return; // Let the browser handle normal scroll
      }
      
      e.preventDefault();
      
      // Improved scroll speed - more responsive
      const scrollAmount = e.deltaY * 1.2;
      targetScrollRef.current += scrollAmount;
      
      // Clamp target scroll position with buffer
      targetScrollRef.current = Math.max(0, Math.min(targetScrollRef.current, maxScrollLeft));
      
      // Start smooth animation if not already running
      if (!scrollAnimationRef.current) {
        lastScrollTimeRef.current = performance.now();
        smoothScrollAnimation();
      }
    }
  }, [isInView, isHoveringExplore, maxScrollLeft]);

  // Smooth scroll animation using requestAnimationFrame with delta time
  const smoothScrollAnimation = () => {
    if (!scrollContainerRef.current) return;

    const currentTime = performance.now();
    const deltaTime = Math.min((currentTime - lastScrollTimeRef.current) / 16.67, 2); // Cap at 2x for slow frames
    lastScrollTimeRef.current = currentTime;

    const current = currentScrollRef.current;
    const target = targetScrollRef.current;
    const difference = target - current;

    // Improved easing factor - smoother and more responsive
    const easing = 0.12 * deltaTime;
    
    // If difference is very small, snap to target
    if (Math.abs(difference) < 0.3) {
      scrollContainerRef.current.scrollLeft = target;
      currentScrollRef.current = target;
      setScrollPosition(target);
      scrollAnimationRef.current = null;
      return;
    }

    // Apply easing with delta time compensation
    const step = difference * easing;
    currentScrollRef.current += step;
    scrollContainerRef.current.scrollLeft = currentScrollRef.current;
    setScrollPosition(currentScrollRef.current);

    // Continue animation
    scrollAnimationRef.current = requestAnimationFrame(smoothScrollAnimation);
  };

  // Initialize current scroll position
  useEffect(() => {
    if (scrollContainerRef.current) {
      currentScrollRef.current = scrollContainerRef.current.scrollLeft;
      targetScrollRef.current = scrollContainerRef.current.scrollLeft;
    }
  }, []);

  // Handle page visibility changes (when user switches tabs or minimizes browser)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Page is hidden - cancel any ongoing animations
        if (scrollAnimationRef.current) {
          cancelAnimationFrame(scrollAnimationRef.current);
          scrollAnimationRef.current = null;
        }
      } else {
        // Page is visible again - reset scroll refs to current position
        if (scrollContainerRef.current) {
          currentScrollRef.current = scrollContainerRef.current.scrollLeft;
          targetScrollRef.current = scrollContainerRef.current.scrollLeft;
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Handle mouse leave from window (user moves cursor out of browser)
  useEffect(() => {
    const handleMouseLeave = () => {
      setIsHoveringExplore(false);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Add wheel event listener - properly managed with cleanup
  useEffect(() => {
    if (isInView && isHoveringExplore) {
      document.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      document.removeEventListener('wheel', handleWheel, { passive: false });
      // Cancel animation frame if running
      if (scrollAnimationRef.current) {
        cancelAnimationFrame(scrollAnimationRef.current);
        scrollAnimationRef.current = null;
      }
    };
  }, [isInView, isHoveringExplore, handleWheel]);

  // Calculate scroll indicator position
  const scrollIndicatorX = maxScrollLeft > 0 ? (scrollPosition / maxScrollLeft) * 75 + 10 : 10;

  // Render layout based on type
  const renderLayout = (section) => {
    switch (section.layout) {
      case 'overlapping-left':
        return <OverlappingLeftLayout section={section} />;
      case 'split-diagonal':
        return <SplitDiagonalLayout section={section} />;
      case 'stacked-offset':
        return <StackedOffsetLayout section={section} />;
      case 'asymmetric-grid':
        return <AsymmetricGridLayout section={section} />;
      case 'overlapping-right':
        return <OverlappingRightLayout section={section} />;
      case 'large-feature':
        return <LargeFeatureLayout section={section} />;
      default:
        return null;
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen bg-white text-gray-800 overflow-hidden"
      style={{ 
        cursor: isHoveringExplore ? 'none' : 'default' 
      }}
    >
      {/* Custom Cursor Circle with improved design */}
      {isHoveringExplore && (
        <>
          <div
            className="fixed pointer-events-none z-50 w-20 h-20 border border-gray-800 rounded-full mix-blend-difference"
            style={{
              left: cursorPos.x - 40,
              top: cursorPos.y - 40,
              transform: 'scale(1)',
              willChange: 'transform, left, top'
            }}
          />
          <div
            className="fixed pointer-events-none z-50 w-2 h-2 bg-gray-800 rounded-full mix-blend-difference"
            style={{
              left: cursorPos.x - 4,
              top: cursorPos.y - 4,
              willChange: 'left, top'
            }}
          />
        </>
      )}

      <div 
        ref={exploreAreaRef}
        onMouseEnter={() => setIsHoveringExplore(true)}
        onMouseLeave={() => setIsHoveringExplore(false)}
        className="relative h-full"
      >
        <div 
          ref={scrollContainerRef}
          className="flex h-full overflow-x-auto scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
          onScroll={() => {
            if (scrollContainerRef.current && !scrollAnimationRef.current) {
              // Update refs when user manually scrolls (touch, trackpad, etc.)
              const scrollLeft = scrollContainerRef.current.scrollLeft;
              currentScrollRef.current = scrollLeft;
              targetScrollRef.current = scrollLeft;
              setScrollPosition(scrollLeft);
            }
          }}
        >
          
          {/* Intro Panel */}
          <div className="flex-shrink-0 w-screen h-full relative bg-gradient-to-br from-gray-50 to-white">
            <div className="w-full h-full flex items-center px-8 md:px-24">
              <div className="max-w-xl z-10">
                <div className="flex items-center space-x-4 mb-6">
                  <hr className="w-16 border-gray-500" />
                  <span className="text-sm uppercase tracking-[0.3em] text-gray-600 font-light">Privacy & Space</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-thin leading-[0.95] mb-8" style={{ fontFamily: 'serif' }}>
                  Explore<br />Our Home
                </h2>
                <p className="mt-6 text-gray-600 leading-relaxed text-lg max-w-lg">
                  {sections[0].description}
                </p>
                <button className="mt-10 px-10 py-4 border-2 border-gray-800 text-gray-800 uppercase tracking-[0.2em] text-xs font-medium hover:bg-gray-800 hover:text-white transition-all duration-500 hover:tracking-[0.3em]">
                  Inquire Now
                </button>
              </div>
              
              {/* Enhanced intro images */}
              <div className="absolute top-0 right-0 w-3/5 h-full">
                <img 
                  src={sections[0].images.main} 
                  alt="Villa exterior" 
                  className="absolute top-[8%] right-[-5%] w-[85%] h-[55%] object-cover opacity-90 shadow-2xl"
                />
                <img 
                  src={sections[0].images.secondary} 
                  alt="Relaxing space" 
                  className="absolute bottom-[8%] right-[20%] w-[45%] h-[48%] object-cover shadow-xl border-8 border-white"
                />
              </div>
            </div>
          </div>

          {/* Gallery Panels with different layouts */}
          {sections.slice(1).map((section, index) => (
            <div key={index} className="flex-shrink-0 w-screen h-full relative">
              {renderLayout(section)}
            </div>
          ))}
        </div>
        
        {/* Enhanced Scroll Progress Indicator */}
        <div className="absolute bottom-12 left-0 right-0 h-20 flex items-center px-[5%]">
          <div className="relative w-full h-px bg-gray-300">
            {/* Progress line */}
            <div 
              className="absolute top-0 left-0 h-full bg-gray-800"
              style={{ 
                width: `${maxScrollLeft > 0 ? (scrollPosition / maxScrollLeft) * 100 : 0}%`,
                willChange: 'width'
              }}
            ></div>
            
            {/* Animated indicator */}
            <div 
              style={{ 
                left: `${scrollIndicatorX}%`,
                willChange: 'left'
              }} 
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
            >
              <div className="relative w-16 h-16 flex items-center justify-center">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border border-gray-400 animate-pulse"></div>
                {/* Inner circle with arrow */}
                <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-300">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Scroll instruction text */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-widest uppercase text-gray-400">
            Scroll to explore
          </div>
        </div>
      </div>

      {/* Custom scrollbar hiding */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Explore;