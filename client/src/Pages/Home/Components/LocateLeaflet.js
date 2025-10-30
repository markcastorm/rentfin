import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LocateLeaflet.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom marker icon with your brand colors
const createCustomIcon = (color = '#2c5f6f', isActive = false) => {
  const size = isActive ? 50 : 40;
  return L.divIcon({
    className: 'custom-marker-icon',
    html: `
      <div class="marker-pin ${isActive ? 'active' : ''}" style="background: linear-gradient(135deg, ${color} 0%, #4a8fa3 100%);">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="white"/>
          <circle cx="12" cy="9" r="2.5" fill="${color}"/>
        </svg>
        <div class="marker-pulse"></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
};

// Component to handle map animations and bounds
function MapController({ locations, selectedLocation }) {
  const map = useMap();

  useEffect(() => {
    if (locations.length > 0) {
      // Create bounds that include all locations
      const bounds = L.latLngBounds(
        locations.map(loc => [loc.coordinates.lat, loc.coordinates.lng])
      );
      
      // Fit map to show all of Kenya with padding
      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 7,
        animate: true,
        duration: 1.5
      });
    }
  }, [locations, map]);

  useEffect(() => {
    if (selectedLocation) {
      map.flyTo(
        [selectedLocation.coordinates.lat, selectedLocation.coordinates.lng],
        10,
        { duration: 1.5 }
      );
    }
  }, [selectedLocation, map]);

  return null;
}

const LocateLeaflet = () => {
  const [activeLocation, setActiveLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isMapVisible, setIsMapVisible] = useState(false);

  // Kenya center coordinates
  const kenyaCenter = [-0.0236, 37.9062];

  // Property locations across Kenya
  const locations = [
    {
      id: 1,
      name: "Nairobi CBD",
      type: "Premium Apartments",
      coordinates: { lat: -1.2864, lng: 36.8172 },
      available: 15,
      priceRange: "KES 8M - 15M",
      description: "Modern apartments in the heart of Nairobi with stunning city views",
      color: "#2c5f6f",
      amenities: ["24hr Security", "Parking", "Gym"]
    },
    {
      id: 2,
      name: "Mombasa",
      type: "Beach Villas",
      coordinates: { lat: -4.0435, lng: 39.6682 },
      available: 8,
      priceRange: "KES 25M - 50M",
      description: "Luxury beachfront properties with ocean views",
      color: "#3a7b8f",
      amenities: ["Beach Access", "Pool", "Garden"]
    },
    {
      id: 3,
      name: "Kisumu",
      type: "Lakefront Homes",
      coordinates: { lat: -0.0917, lng: 34.7680 },
      available: 10,
      priceRange: "KES 12M - 20M",
      description: "Beautiful homes overlooking Lake Victoria",
      color: "#2c5f6f",
      amenities: ["Lake View", "Boat Dock", "Gardens"]
    },
    {
      id: 4,
      name: "Nakuru",
      type: "Country Estates",
      coordinates: { lat: -0.3031, lng: 36.0800 },
      available: 6,
      priceRange: "KES 15M - 30M",
      description: "Spacious estates with agricultural potential",
      color: "#4a8fa3",
      amenities: ["Large Land", "Farming", "Privacy"]
    },
    {
      id: 5,
      name: "Eldoret",
      type: "Modern Townhouses",
      coordinates: { lat: 0.5143, lng: 35.2698 },
      available: 12,
      priceRange: "KES 9M - 16M",
      description: "Contemporary townhouses in growing urban center",
      color: "#2c5f6f",
      amenities: ["Gated Community", "Playground", "Clubhouse"]
    },
    {
      id: 6,
      name: "Nyeri",
      type: "Highland Retreats",
      coordinates: { lat: -0.4197, lng: 36.9475 },
      available: 7,
      priceRange: "KES 18M - 35M",
      description: "Serene properties with mountain views",
      color: "#3a7b8f",
      amenities: ["Mountain View", "Cool Climate", "Nature"]
    },
    {
      id: 7,
      name: "Malindi",
      type: "Coastal Apartments",
      coordinates: { lat: -3.2167, lng: 40.1167 },
      available: 9,
      priceRange: "KES 10M - 18M",
      description: "Relaxing coastal living with beach proximity",
      color: "#4a8fa3",
      amenities: ["Beach Nearby", "Pool", "Security"]
    },
    {
      id: 8,
      name: "Thika",
      type: "Suburban Villas",
      coordinates: { lat: -1.0332, lng: 37.0690 },
      available: 11,
      priceRange: "KES 13M - 22M",
      description: "Family homes in rapidly developing area",
      color: "#2c5f6f",
      amenities: ["Schools Nearby", "Shopping", "Transport"]
    }
  ];

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
        }
      });
    }, observerOptions);

    const mapSection = document.querySelector('.locate-leaflet-section');
    if (mapSection) {
      observer.observe(mapSection);
    }

    return () => {
      if (mapSection) {
        observer.unobserve(mapSection);
      }
    };
  }, []);

  const handleMarkerClick = (location) => {
    setSelectedLocation(location);
    setActiveLocation(location.id);
  };

  const handleMarkerMouseOver = (location) => {
    if (!selectedLocation) {
      setActiveLocation(location.id);
    }
  };

  const handleMarkerMouseOut = () => {
    if (!selectedLocation) {
      setActiveLocation(null);
    }
  };

  const resetView = () => {
    setSelectedLocation(null);
    setActiveLocation(null);
  };

  return (
    <section id="locate-leaflet-section" className="locate-leaflet-section">
      <div className="locate-container">
        <div className="locate-content">
          
          {/* Header Section */}
          <div className="locate-header">
            <div className="locate-title-wrapper">
              <h2 className={`locate-title ${isMapVisible ? 'animate-in' : ''}`}>
                Discover Properties Across Kenya
              </h2>
            </div>
            <div className="locate-description">
              <p className={`locate-text ${isMapVisible ? 'animate-in delay-1' : ''}`}>
                From bustling cities to serene coastal towns, explore premium properties 
                in Kenya's most desirable locations. Your dream home awaits.
              </p>
            </div>
            <a 
              href="#inquire" 
              className={`locate-button ${isMapVisible ? 'animate-in delay-2' : ''}`}
            >
              <span className="button-text">Inquire Now</span>
              <div className="button-background">
                <div className="button-layer"></div>
              </div>
            </a>
          </div>

          {/* Map Section */}
          <div className={`map-wrapper ${isMapVisible ? 'map-visible' : ''}`}>
            
            {/* Reset View Button */}
            {selectedLocation && (
              <button className="reset-view-btn" onClick={resetView}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Reset View
              </button>
            )}

            {/* Leaflet Map */}
            <MapContainer 
              center={kenyaCenter} 
              zoom={6} 
              className="leaflet-map-container"
              scrollWheelZoom={true}
              zoomControl={true}
            >
              {/* Beautiful Map Tiles - Multiple options commented for your choice */}
              
              {/* Option 1: Light & Clean (Recommended) */}
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Option 2: CartoDB Positron (Very Clean) - Uncomment to use */}
              {/* <TileLayer
                attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              /> */}
              
              {/* Option 3: Stamen Terrain (Shows geography) - Uncomment to use */}
              {/* <TileLayer
                attribution='Map tiles by <a href="http://stamen.com">Stamen Design</a>'
                url="https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png"
              /> */}

              {/* Map Controller for animations */}
              <MapController 
                locations={locations} 
                selectedLocation={selectedLocation}
              />

              {/* Location Markers */}
              {locations.map((location) => (
                <React.Fragment key={location.id}>
                  {/* Main Marker */}
                  <Marker
                    position={[location.coordinates.lat, location.coordinates.lng]}
                    icon={createCustomIcon(location.color, activeLocation === location.id)}
                    eventHandlers={{
                      click: () => handleMarkerClick(location),
                      mouseover: () => handleMarkerMouseOver(location),
                      mouseout: handleMarkerMouseOut,
                    }}
                  >
                    <Popup className="custom-popup">
                      <div className="popup-content">
                        <h3 className="popup-title">{location.name}</h3>
                        <p className="popup-type">{location.type}</p>
                        <p className="popup-description">{location.description}</p>
                        
                        <div className="popup-details">
                          <div className="detail-row">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M13 5H3c-.55 0-1 .45-1 1v7c0 .55.45 1 1 1h10c.55 0 1-.45 1-1V6c0-.55-.45-1-1-1z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                              <path d="M5 5V3c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                            </svg>
                            <span>{location.available} Available</span>
                          </div>
                          <div className="detail-row price">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                              <path d="M8 5v6M6 7h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                            <span>{location.priceRange}</span>
                          </div>
                        </div>

                        <div className="popup-amenities">
                          {location.amenities.map((amenity, index) => (
                            <span key={index} className="amenity-tag">{amenity}</span>
                          ))}
                        </div>

                        <button className="popup-view-btn">
                          View Properties →
                        </button>
                      </div>
                    </Popup>
                  </Marker>

                  {/* Radius Circle for visual effect */}
                  {activeLocation === location.id && (
                    <Circle
                      center={[location.coordinates.lat, location.coordinates.lng]}
                      radius={50000}
                      pathOptions={{
                        color: location.color,
                        fillColor: location.color,
                        fillOpacity: 0.1,
                        weight: 2,
                        opacity: 0.5,
                      }}
                    />
                  )}
                </React.Fragment>
              ))}
            </MapContainer>

            {/* Location Cards - Side Panel */}
            <div className="locations-panel">
              <h3 className="panel-title">Featured Locations</h3>
              <div className="locations-list">
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className={`location-card ${activeLocation === location.id ? 'active' : ''}`}
                    onClick={() => handleMarkerClick(location)}
                    onMouseEnter={() => handleMarkerMouseOver(location)}
                    onMouseLeave={handleMarkerMouseOut}
                  >
                    <div className="card-header">
                      <div 
                        className="card-marker" 
                        style={{ background: `linear-gradient(135deg, ${location.color} 0%, #4a8fa3 100%)` }}
                      />
                      <div className="card-info">
                        <h4 className="card-name">{location.name}</h4>
                        <p className="card-type">{location.type}</p>
                      </div>
                    </div>
                    <div className="card-stats">
                      <span className="stat">{location.available} units</span>
                      <span className="stat price">{location.priceRange}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Legend */}
            <div className={`map-legend ${isMapVisible ? 'animate-in delay-3' : ''}`}>
              <div className="legend-title">Property Types</div>
              <div className="legend-item">
                <div className="legend-marker premium"></div>
                <span>Urban Properties</span>
              </div>
              <div className="legend-item">
                <div className="legend-marker luxury"></div>
                <span>Coastal & Resort</span>
              </div>
              <div className="legend-item">
                <div className="legend-marker available"></div>
                <span>Highland & Rural</span>
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className={`stats-section ${isMapVisible ? 'animate-in delay-4' : ''}`}>
            <div className="stat-card">
              <div className="stat-number">8</div>
              <div className="stat-label">Major Locations</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">78+</div>
              <div className="stat-label">Properties Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">KES 8M+</div>
              <div className="stat-label">Starting Price</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Quality Assured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocateLeaflet;