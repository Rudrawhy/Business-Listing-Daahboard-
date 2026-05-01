import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CustomBarChart, CustomPieChart } from './Charts';

const API_BASE_URL = 'http://localhost:8000/api/dashboard';

const Dashboard = () => {
  const [cityData, setCityData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [sourceData, setSourceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Carousel State
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cityRes, categoryRes, sourceRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/city-count`),
          axios.get(`${API_BASE_URL}/category-count`),
          axios.get(`${API_BASE_URL}/source-count`)
        ]);

        setCityData(cityRes.data);
        setCategoryData(categoryRes.data);
        setSourceData(sourceRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("System Offline: Unable to establish connection with data core.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Initializing Analytics Core...</div>;
  if (error) return <div className="error">{error}</div>;

  const slides = [
    { 
      id: 0, 
      title: 'Geographic Distribution', 
      component: <CustomBarChart data={cityData} />, 
      infoTitle: 'City Demographics', 
      infoDesc: 'This module analyzes the geographic spread of intercepted business listings, providing a macro-level view of deployment zones across major metropolitan areas.' 
    },
    { 
      id: 1, 
      title: 'Sector Breakdown', 
      component: <CustomPieChart data={categoryData} />, 
      infoTitle: 'Industry Sectors', 
      infoDesc: 'A categorized breakdown of local business sectors. The pie chart visualizes market dominance and sector distribution among the scraped directory data.' 
    },
    { 
      id: 2, 
      title: 'Ingestion Sources', 
      component: <CustomBarChart data={sourceData} color="#444444" />, 
      infoTitle: 'Data Telemetry', 
      infoDesc: 'Tracks the origin directories of our data points. When anti-bot measures successfully block a request (e.g., 403 Forbidden on YellowPages), the system automatically logs the fallback mechanism here.' 
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const getCardClass = (index) => {
    if (index === activeIndex) return 'card-active';
    if (index === (activeIndex - 1 + slides.length) % slides.length) return 'card-left';
    if (index === (activeIndex + 1) % slides.length) return 'card-right';
    return 'card-hidden';
  };

  return (
    <>
      <nav className="top-nav">
        <h1><span>Business</span> Listings Analytics</h1>
      </nav>

      <div className="dashboard-container">
        
        {/* 3D CoverFlow Carousel */}
        <div className="carousel-wrapper">
          {slides.map((slide, index) => {
            const cardClass = getCardClass(index);
            return (
              <div 
                key={slide.id} 
                className={`carousel-card ${cardClass}`}
                onClick={() => {
                  if (cardClass === 'card-left') handlePrev();
                  if (cardClass === 'card-right') handleNext();
                }}
              >
                <h2 className="card-title">{slide.title}</h2>
                <div className="chart-container">
                  {slide.component}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Info Panel */}
        <div className="info-panel" key={activeIndex}>
          <h3>{slides[activeIndex].infoTitle}</h3>
          <p>{slides[activeIndex].infoDesc}</p>
          
          <div className="carousel-controls">
            <button className="nav-btn" onClick={handlePrev}>&lt; Previous</button>
            <button className="nav-btn" onClick={handleNext}>Next &gt;</button>
          </div>
        </div>

      </div>
    </>
  );
};

export default Dashboard;
