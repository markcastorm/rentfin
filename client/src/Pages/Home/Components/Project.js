import React from 'react';

const Project = () => {
  return (
    <section className="relative min-h-screen w-full bg-black text-white overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://a2.storyblok.com/f/331817/1920x1103/0a6c24eee9/tmd9.jpg/m/1920x0/filters:format(webp):quality(70)"
          alt="Featured Project Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/40"></div>

      {/* Content Wrapper */}
      <div className="relative z-20 w-full px-6 md:px-12 lg:px-16 xl:px-24 py-16 md:py-24">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
            
            {/* Project Card (Left Side) */}
            <div className="lg:col-span-7 xl:col-span-6">
              <a 
                href="/projects/the-momentum" 
                className="group relative block w-full max-w-[584px] text-white no-underline"
              >
                {/* Main Card Container with Frame - Background: #4c4949 with 21.333px padding */}
                <div 
                  className="relative transition-all duration-500 group-hover:brightness-110"
                  style={{ 
                    backgroundColor: '#4c4949',
                    padding: '21.333px'
                  }}
                >
                  
                  {/* Image Wrapper */}
                  <div className="relative overflow-hidden w-full">
                    <img
                      src="https://a2.storyblok.com/f/331817/1920x1103/0a6c24eee9/tmd9.jpg/m/1920x0/filters:format(webp):quality(70)"
                      alt="The Momentum DISTRICT"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ aspectRatio: '541.2 / 566.95' }}
                    />
                    
                    {/* Small watermark text */}
                    <div className="absolute bottom-3 left-3 text-[10px] text-white/50 font-light">
                      *for illustrative purposes only
                    </div>
                  </div>
                  
                  {/* Specs Wrapper - with relative positioning for the icon */}
                  <div 
                    className="w-full relative"
                    style={{ 
                      marginTop: '32px'
                    }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold tracking-wide text-white uppercase transition-colors duration-300 group-hover:text-white/90 mb-4">
                      THE MOMENTUM DISTRICT
                    </h3>
                    <div className="flex flex-col space-y-2 text-sm md:text-base text-white/70 font-light mb-4 pb-12">
                      <span>422 units</span>
                      <span>3 min to Layan Beach</span>
                      <span>Under construction</span>
                    </div>
                    
                    {/* Plus Icon - Bottom Right Corner of Text Area */}
                    <div className="absolute bottom-0 right-0 opacity-70 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="iconGradient" x1="12" y1="1" x2="12" y2="23" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#FFCE7E"></stop>
                            <stop offset="1" stopColor="#997C4B"></stop>
                          </linearGradient>
                        </defs>
                        <path d="M11 13V23H13V13H23V11H13V1H11V11H1V13H11Z" fill="url(#iconGradient)"></path>
                      </svg>
                    </div>
                  </div>
                  
                </div>
              </a>
            </div>
            
            {/* Text Content (Right Side) */}
            <div className="lg:col-span-5 xl:col-span-6 text-left space-y-8 lg:pl-8">
              <div>
                <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold uppercase tracking-tight leading-none">
                  OUR
                  <br/>
                  PROJECTS
                </h2>
              </div>
              
              <p className="text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-xl font-light">
                Explore our ongoing and completed projects to see how we bring ideas to life — shaping the future of real estate in Phuket.
              </p>
              
              {/* Golden Button */}
              <div className="pt-4">
                <a 
                  href="/projects" 
                  className="golden-button group inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-gradient-to-br from-[#D4AF37] via-[#C9A961] to-[#B8935A] text-black font-bold text-xs md:text-sm tracking-widest uppercase rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-600/40 hover:scale-[1.02] active:scale-95"
                >
                  <span>GO TO ALL PROJECTS</span>
                  <svg 
                    width="18" 
                    height="18" 
                    viewBox="0 0 20 20" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    <path d="M3.53102 3.52659L15.3258 3.51869L15.3272 3.51732L15.3285 3.51869L16.5067 3.51791L16.4981 16.4913L14.8304 16.4924L14.8371 6.36442L4.13151 17.07L2.953 15.8915L13.6568 5.18766L3.52992 5.19436L3.53102 3.52659Z" fill="currentColor"></path>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style jsx>{`
        .golden-button {
          position: relative;
          overflow: hidden;
        }
        
        .golden-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.5s;
        }
        
        .golden-button:hover::before {
          left: 100%;
        }
      `}</style>
    </section>
  );
};

export default Project;