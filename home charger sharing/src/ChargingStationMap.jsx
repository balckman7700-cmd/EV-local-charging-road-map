import React, { useEffect, useState } from "react";
import "./App.css";

const ChargingStationMap = () => {
  const [stations, setStations] = useState([]);
  const [bangladeshBounds, setBangladeshBounds] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredStations, setFilteredStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mapMode, setMapMode] = useState("default"); // default, satellite, terrain, traffic, streetview
  const [theme, setTheme] = useState("light"); // light or dark mode
  const [hoveredStation, setHoveredStation] = useState(null);
  const [selectedStation, setSelectedStation] = useState(null);
  const [streetViewActive, setStreetViewActive] = useState(false);
  const [user, setUser] = useState(null); // { name, phone }
  const [showLogin, setShowLogin] = useState(false);
  const [loginData, setLoginData] = useState({ name: "", phone: "" });

  // Bangladesh approximate bounds (lat/lng box)
  const bangladeshBoundsData = {
    north: 26.8,
    south: 20.6,
    east: 92.8,
    west: 88.0,
  };

  useEffect(() => {
    setBangladeshBounds(bangladeshBoundsData);
    loadChargingStations();

    // Check local storage for existing user session
    const savedUser = localStorage.getItem("ev_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const loadChargingStations = async () => {
    setLoading(true);
    try {
      const sampleData = getSampleStations();
      setStations(sampleData);
      setFilteredStations(sampleData);
    } catch (error) {
      console.error("Error loading stations:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSampleStations = () => {
    return [
      {
        id: "bd-001",
        name: "Dhaka Central BYD Home Charger",
        lat: 23.8103,
        lng: 90.4125,
        type: "BYD Home",
        owner: "Rahim Ahmed",
        phone: "+8801712345678",
        status: "available",
        connectorType: "Type 2",
        power: "7kW",
        chargingCostPerKWh: "৳120",
        locationDetails: "Dhaka City, Mirpur Area",
        compatibleEVs: ["BYD Atto 3", "BYD Dolphin", "Tesla Model 3", "Hyundai Ioniq 5"],
        chargingTime: "4-6 hours for 80%",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&q=80",
      },
      {
        id: "bd-002",
        name: "Chittagong Corporate Center",
        lat: 22.3565,
        lng: 91.7838,
        type: "Public Station",
        owner: "City Corp",
        phone: "+8801876543210",
        status: "occupied",
        connectorType: "CCS",
        power: "50kW",
        chargingCostPerKWh: "৳150",
        locationDetails: "Chittagong Port Area",
        compatibleEVs: ["All CCS2 compatible EVs", "Porsche Taycan", "Audi e-tron"],
        chargingTime: "45 mins for 80%",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80",
      },
      {
        id: "bd-003",
        name: "Sylhet Residential Complex",
        lat: 24.8898,
        lng: 91.8731,
        type: "BYD Home",
        owner: "Fatima Begum",
        phone: "+8801998765432",
        status: "available",
        connectorType: "Type 2",
        power: "7kW",
        chargingCostPerKWh: "৳110",
        locationDetails: "Sylhet Civil Area",
        compatibleEVs: ["BYD Atto 3", "MG ZS EV", "Nissan Leaf"],
        chargingTime: "6-8 hours full charge",
        image: "https://images.unsplash.com/photo-1558441719-67793d9021e1?w=500&q=80",
      },
      {
        id: "bd-004",
        name: "Rajshahi University Station",
        lat: 24.3732,
        lng: 88.6142,
        type: "Public Station",
        owner: "University Authority",
        phone: "+8801755555555",
        status: "available",
        connectorType: "CHAdeMO",
        power: "100kW",
        chargingCostPerKWh: "৳180",
        locationDetails: "Rajshahi University Campus",
        compatibleEVs: ["Nissan Leaf", "Mitsubishi i-MiEV", "Lexus UX300e"],
        chargingTime: "30 mins for 80%",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&q=80",
      },
      {
        id: "bd-005",
        name: "Khulna Home Charger",
        lat: 22.8432,
        lng: 89.5388,
        type: "BYD Home",
        owner: "Khaled Hasan",
        phone: "+8801666666666",
        status: "available",
        connectorType: "Type 2",
        power: "7kW",
        chargingCostPerKWh: "৳115",
        locationDetails: "Khulna City, Khalishpur",
        compatibleEVs: ["BYD Seal", "Tesla Model Y", "MG 4"],
        chargingTime: "5-7 hours full charge",
        image: "https://images.unsplash.com/photo-1558441719-67793d9021e1?w=500&q=80",
      },
      {
        id: "bd-006",
        name: "Barisal Municipal Center",
        lat: 22.7013,
        lng: 90.3534,
        type: "Public Station",
        owner: "Barisal City Corp",
        phone: "+8801555555555",
        status: "maintenance",
        connectorType: "CCS",
        power: "50kW",
        chargingCostPerKWh: "৳155",
        locationDetails: "Barisal City Center",
        compatibleEVs: ["All modern CCS2 EVs"],
        chargingTime: "50 mins for 80%",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80",
      },
    ];
  };

  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    if (query) {
      const matches = stations.filter(
        (station) =>
          station.name.toLowerCase().includes(query) ||
          station.owner.toLowerCase().includes(query) ||
          station.type.toLowerCase().includes(query) ||
          station.locationDetails.toLowerCase().includes(query)
      );
      setFilteredStations(matches);
    } else {
      setFilteredStations(stations);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.name && loginData.phone) {
      setUser(loginData);
      localStorage.setItem("ev_user", JSON.stringify(loginData));
      setShowLogin(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ev_user");
  };

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleModeChange = (mode) => {
    setMapMode(mode);
    if (mode === "streetview") {
      setStreetViewActive(true);
    } else {
      setStreetViewActive(false);
    }
  };

  const formatPower = (power) => {
    if (!power) return "";
    if (power.includes("kW")) return power;
    return `${power}kW`;
  };

  const openGoogleMaps = (station) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;
    window.open(url, "_blank");
  };

  const shareWhatsAppLocation = (station) => {
    const text = `Hey, I'm heading to this EV charging station: ${station.name}. It's located at ${station.locationDetails}. Tracking my root here: https://maps.google.com/?q=${station.lat},${station.lng}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const getGoogleMapsEmbedUrl = () => {
    if (mapMode === "streetview") {
      const lat = activeStation ? activeStation.lat : 23.8103;
      const lng = activeStation ? activeStation.lng : 90.4125;
      return `https://maps.google.com/maps?q=${lat},${lng}&layer=c&cbll=${lat},${lng}&output=embed`;
    }
    const typeMap = { default: "m", satellite: "k", terrain: "p", traffic: "m" };
    const t = mapMode === "default" ? "m" : typeMap[mapMode] || "m";
    return `https://maps.google.com/maps?q=Bangladesh&t=${t}&z=7&output=embed`;
  };

  if (loading) {
    return (
      <div className="loading">
        Loading charging station map...
      </div>
    );
  }

  const activeStation = selectedStation ? stations.find(s => s.id === selectedStation) : null;

  return (
    <div className={`map-container ${theme}-theme`} data-theme={theme}>
      {/* Top Header & Navigation Bar */}
      <header className="app-header">
        <div className="header-content">
          <div className="brand-title">
            <div className="logo-icon">⚡</div>
            <div>
              <h1>
                EV Charging Map <span className="country-tag">Bangladesh</span>
              </h1>
              <p className="subtitle">
                Connect EV owners to other EV owners' public & locally charging points across Bangladesh
              </p>
            </div>
          </div>

          <div className="header-actions">
            {user ? (
              <div className="user-profile">
                <span className="user-name">👤 {user.name}</span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <button className="login-trigger-btn" onClick={() => setShowLogin(true)}>Sign In</button>
            )}

            {/* Dark/Light Mode Toggle Button */}
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === "light" ? "Dark" : "Normal/Light"} Mode`}
            >
              {theme === "light" ? (
                <>
                  <span className="btn-icon">🌙</span>
                </>
              ) : (
                <>
                  <span className="btn-icon">☀️</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="login-modal">
            <button className="close-modal" onClick={() => setShowLogin(false)}>✕</button>
            <h2>Sign In / Log In</h2>
            <p>Enter your details to access station features</p>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  value={loginData.name}
                  onChange={(e) => setLoginData({...loginData, name: e.target.value})}
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  value={loginData.phone}
                  onChange={(e) => setLoginData({...loginData, phone: e.target.value})}
                  placeholder="+8801XXXXXXXX"
                />
              </div>
              <button type="submit" className="login-submit-btn">Login Now</button>
            </form>
          </div>
        </div>
      )}

      {/* Control Panel: Search & Google Maps View Switcher */}
      <section className="search-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search stations by name, area, owner..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => {
                setSearchQuery("");
                setFilteredStations(stations);
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Google Maps Layer View Switcher */}
        <div className="map-layer-switcher">
          <span className="layer-label">Map Layers:</span>
          <div className="layer-buttons">
            <button
              className={`layer-btn ${mapMode === "default" ? "active" : ""}`}
              onClick={() => handleModeChange("default")}
              title="Standard Map View"
            >
              <span className="layer-icon">🗺️</span>
            </button>

            <button
              className={`layer-btn ${mapMode === "satellite" ? "active" : ""}`}
              onClick={() => handleModeChange("satellite")}
              title="Satellite Imagery"
            >
              <span className="layer-icon">🛰️</span>
            </button>

            <button
              className={`layer-btn ${mapMode === "terrain" ? "active" : ""}`}
              onClick={() => handleModeChange("terrain")}
              title="Terrain & Topography"
            >
              <span className="layer-icon">🏔️</span>
            </button>

            <button
              className={`layer-btn ${mapMode === "traffic" ? "active" : ""}`}
              onClick={() => handleModeChange("traffic")}
              title="Traffic Flow Overlay"
            >
              <span className="layer-icon">🚦</span>
            </button>

            <button
              className={`layer-btn ${mapMode === "streetview" ? "active" : ""}`}
              onClick={() => handleModeChange("streetview")}
              title="Interactive Street View"
            >
              <span className="layer-icon">🚶</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Map View Area */}
      <div className="map-area-layout">
        <div className="map-area">
          <div className={`bangladesh-map map-mode-${mapMode}`}>
            <div className="map-grid-overlay"></div>

            {mapMode === "traffic" && (
              <svg className="traffic-overlay-svg" viewBox="0 0 800 600">
                <path d="M 400 120 L 400 240 L 520 480" stroke="#ef4444" strokeWidth="6" fill="none" opacity="0.8" strokeDasharray="8 4" />
                <path d="M 280 230 L 400 240 L 530 200" stroke="#22c55e" strokeWidth="6" fill="none" opacity="0.8" />
                <path d="M 400 240 L 320 420 L 350 480" stroke="#eab308" strokeWidth="5" fill="none" opacity="0.8" />
              </svg>
            )}

            <iframe
      src={getGoogleMapsEmbedUrl()}
      width="100%"
      height="100%"
      style={{ border: 0, position: "absolute", top: 0, left: 0, zIndex: 1 }}
      allowFullScreen=""
      loading="lazy"
    />

            {filteredStations.map((station, index) => {
              const isHovered = hoveredStation === station.id;
              const isSelected = selectedStation === station.id;
              return (
                <div
                  key={station.id}
                  className={`station-marker-wrapper ${isHovered ? "hovered" : ""} ${
                    isSelected ? "selected" : ""
                  }`}
                  style={{
                    left: calculateMarkerPosition(station.lng, bangladeshBounds, index),
                    top: calculateMarkerLatPosition(station.lat, bangladeshBounds, index),
                  }}
                  onMouseEnter={() => setHoveredStation(station.id)}
                  onMouseLeave={() => setHoveredStation(null)}
                  onClick={() => setSelectedStation(station.id)}
                >
                  <div
                    className={`station-marker-pin status-${station.status}`}
                    title={`${station.name} (${station.type})`}
                  >
                    <span className="pin-symbol">
                      {station.type.includes("BYD") ? "⚡" : "🔌"}
                    </span>
                  </div>
                  <div className="marker-label-pill">{station.name.split(" ")[0]}</div>
                  {isHovered && (
                    <div className="station-tooltip">
                      <div className="tooltip-header">
                        <span className="status-dot status-{station.status}" />
                        <div className="tooltip-title-box">
                          <div className="station-name">{station.name}</div>
                          <div className="station-owner">Owner: {station.owner}</div>
                        </div>
                      </div>
                      <div className="tooltip-body">
                        <div className="info-row">
                          <span className="info-label">Type</span>
                          <span className="info-value">{station.connectorType}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Power</span>
                          <span className="info-value">{formatPower(station.power)}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Cost</span>
                          <span className="info-value">{station.chargingCostPerKWh}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Time</span>
                          <span className="info-value">{station.chargingTime}</span>
                        </div>
                      </div>
                      <button className="close-tooltip-btn" onClick={() => setHoveredStation(null)}>✕</button>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="map-legend">
              <div className="legend-title">Station Status</div>
              <div className="legend-grid">
                <div className="legend-item">
                  <span className="legend-dot status-available" />
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot status-occupied" />
                  <span>Occupied</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot status-maintenance" />
                  <span>Maintenance</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Station Info Sheet */}
        {activeStation && (
          <aside className="station-info-sheet">
            <div className="sheet-header">
              <img src={activeStation.image} alt={activeStation.name} className="sheet-hero-img" />
              <button className="close-sheet" onClick={() => setSelectedStation(null)}>✕</button>
              <div className="sheet-title-container">
                <span className={`status-pill status-${activeStation.status}`}>{activeStation.status.toUpperCase()}</span>
                <h2>{activeStation.name}</h2>
                <p className="owner-sub">Owner: {activeStation.owner}</p>
              </div>
            </div>

            <div className="sheet-content">
              <div className="info-grid">
                <div className="info-card">
                  <span className="card-icon">🔌</span>
                  <div className="card-details">
                    <label>Plug Type</label>
                    <strong>{activeStation.connectorType}</strong>
                  </div>
                </div>
                <div className="info-card">
                  <span className="card-icon">⚡</span>
                  <div className="card-details">
                    <label>Charging Power</label>
                    <strong>{formatPower(activeStation.power)}</strong>
                  </div>
                </div>
                <div className="info-card">
                  <span className="card-icon">৳</span>
                  <div className="card-details">
                    <label>Cost / kWh</label>
                    <strong>{activeStation.chargingCostPerKWh}</strong>
                  </div>
                </div>
                <div className="info-card">
                  <span className="card-icon">🕒</span>
                  <div className="card-details">
                    <label>Est. Time</label>
                    <strong>{activeStation.chargingTime}</strong>
                  </div>
                </div>
              </div>

              <div className="compatibility-section">
                <h3>Compatible EVs</h3>
                <div className="ev-tags">
                  {activeStation.compatibleEVs.map((ev, i) => (
                    <span key={i} className="ev-tag">{ev}</span>
                  ))}
                </div>
              </div>

              <div className="location-section">
                <h3>Location & Contact</h3>
                <p className="loc-desc">📍 {activeStation.locationDetails}</p>
                <div className="contact-actions">
                  <a href={`tel:${activeStation.phone}`} className="action-btn call-btn">
                    📞 Call Owner
                  </a>
                  <button className="action-btn chat-btn" onClick={() => window.open(`https://wa.me/${activeStation.phone.replace(/[^0-9]/g, '')}`, "_blank")}>
                    💬 WhatsApp Chat
                  </button>
                </div>
              </div>

              <div className="navigation-footer">
                <h3>Root Confirmation</h3>
                <p>Confirm your root and share location with owner</p>
                <div className="nav-btns">
                  <button className="nav-primary" onClick={() => openGoogleMaps(activeStation)}>
                    🗺️ Open in Google Maps
                  </button>
                  <button className="nav-secondary" onClick={() => shareWhatsAppLocation(activeStation)}>
                    🤳 Share Live Location
                  </button>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      {streetViewActive && (
        <div className="streetview-modal">
          <div className="streetview-header">
            <div className="streetview-title">
              <span>🚶 Street View</span> - {activeStation?.name || "Live Area"}
            </div>
            <button className="close-streetview-btn" onClick={() => setStreetViewActive(false)}>✕</button>
          </div>
          <div className="streetview-viewport">
            <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80" alt="Street View" className="streetview-img" />
          </div>
        </div>
      )}
    </div>
  );
};

const calculateMarkerPosition = (lng, bounds, stationIndex = 0) => {
  const lngRange = bounds.east - bounds.west;
  const lngRatio = (lng - bounds.west) / lngRange;
  // Add slight index-based offset to prevent clustering when zoomed in
  const offset = (stationIndex % 5) * 3;
  return `${lngRatio * 85 + 7 + offset}%`;
};

const calculateMarkerLatPosition = (lat, bounds, stationIndex = 0) => {
  const latRange = bounds.north - bounds.south;
  const latRatio = (lat - bounds.south) / latRange;
  // Add slight index-based offset to prevent clustering when zoomed in
  const offset = (stationIndex % 5) * 2;
  return `${(1 - latRatio) * 75 + 12 + offset}%`;
};

export default ChargingStationMap;