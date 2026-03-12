import { useState } from 'react';
import StatCard from './components/StatCard';
import MapView from './components/MapView';
import { FuelWasteChart, EfficiencyTrendChart, DistanceComparisonChart } from './components/Charts';
import TripTable from './components/TripTable';
import { trips, getFleetStats } from './data/fleetData';
import './App.css';

function App() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const stats = getFleetStats();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <h1>RouteIQ</h1>
          </div>
          <span className="header-tag">Fleet Route Optimization</span>
        </div>
        <div className="header-right">
          <span className="header-meta">GTA Fleet · 100 Vehicles · Feb 2026</span>
          <a
            href="https://richardchacko.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link"
          >
            By Richard Chacko
          </a>
        </div>
      </header>

      <main className="dashboard">
        <section className="intro-banner">
          <div className="intro-text">
            <h2>Fleet Route Optimization Dashboard</h2>
            <p>
              Analyze actual vs optimal routes for a simulated 100-vehicle fleet operating across the
              Greater Toronto Area. Identify inefficiencies, bottleneck zones, and fuel waste to
              uncover savings opportunities.
            </p>
          </div>
          <div className="intro-tips">
            <div className="tip">
              <span className="tip-icon">🗺️</span>
              <span>Click any route on the map to compare actual vs optimal paths</span>
            </div>
            <div className="tip">
              <span className="tip-icon">🔍</span>
              <span>Toggle bottleneck zones to see high-congestion areas</span>
            </div>
            <div className="tip">
              <span className="tip-icon">📋</span>
              <span>Sort and search the trip table to drill into specific trips</span>
            </div>
          </div>
        </section>

        <section className="stats-row">
          <StatCard
            icon="🚛"
            label="Total Trips"
            value={stats.totalTrips}
            color="linear-gradient(135deg, #3b82f6, #2563eb)"
          />
          <StatCard
            icon="📍"
            label="Distance Wasted"
            value={stats.totalDistanceWasted}
            unit=" km"
            trend={3.2}
            color="linear-gradient(135deg, #ef4444, #dc2626)"
          />
          <StatCard
            icon="⛽"
            label="Fuel Cost Wasted"
            value={`$${stats.totalFuelWasted}`}
            trend={1.8}
            color="linear-gradient(135deg, #f97316, #ea580c)"
          />
          <StatCard
            icon="⏱️"
            label="Time Wasted"
            value={stats.totalTimeWasted}
            unit=" min"
            trend={-2.1}
            color="linear-gradient(135deg, #8b5cf6, #7c3aed)"
          />
          <StatCard
            icon="📊"
            label="Avg Efficiency"
            value={`${stats.avgEfficiency}%`}
            color="linear-gradient(135deg, #10b981, #059669)"
          />
          <StatCard
            icon="🚗"
            label="Active Vehicles"
            value={stats.activeVehicles}
            color="linear-gradient(135deg, #06b6d4, #0891b2)"
          />
        </section>

        <section className="map-section">
          <div className="section-toolbar">
            <h2>Route Map</h2>
            <div className="toolbar-controls">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={showHeatmap}
                  onChange={(e) => setShowHeatmap(e.target.checked)}
                />
                <span className="toggle-slider"></span>
                Bottleneck Zones
              </label>
              {selectedTrip && (
                <button className="clear-btn" onClick={() => setSelectedTrip(null)}>
                  Clear Selection
                </button>
              )}
            </div>
          </div>
          <MapView
            trips={trips}
            selectedTrip={selectedTrip}
            onSelectTrip={setSelectedTrip}
            showHeatmap={showHeatmap}
          />
        </section>

        <section className="charts-row">
          <FuelWasteChart />
          <EfficiencyTrendChart />
        </section>

        <section className="charts-row single">
          <DistanceComparisonChart />
        </section>

        <section className="table-section">
          <TripTable
            trips={trips}
            selectedTrip={selectedTrip}
            onSelectTrip={setSelectedTrip}
          />
        </section>

        <footer className="app-footer">
          <p>
            RouteIQ — Fleet Route Optimization Dashboard · Built by{' '}
            <a href="https://richardchacko.github.io" target="_blank" rel="noopener noreferrer">
              Richard Chacko
            </a>
          </p>
          <p className="footer-note">
            Simulated data for demonstration purposes. Not affiliated with any fleet operator.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
