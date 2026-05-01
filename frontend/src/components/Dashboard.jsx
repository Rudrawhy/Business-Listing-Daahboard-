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
        setError("Failed to load dashboard data. Please ensure the backend is running.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Dashboard Analytics...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard-container">
      <header>
        <h1>Business Listings Analytics</h1>
        <p>Comprehensive overview of scraped business directories</p>
      </header>

      <div className="grid-layout">
        {/* City Distribution */}
        <div className="glass-card stagger-1">
          <h2 className="card-title">🏙️ City Distribution</h2>
          <div className="chart-container">
            <CustomBarChart data={cityData} />
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass-card stagger-2">
          <h2 className="card-title">📂 Category Breakdown</h2>
          <div className="chart-container">
            <CustomPieChart data={categoryData} />
          </div>
        </div>

        {/* Source Analysis */}
        <div className="glass-card stagger-3">
          <h2 className="card-title">🌐 Data Sources</h2>
          <div className="chart-container">
            <CustomBarChart data={sourceData} color="#10b981" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
