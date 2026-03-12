import { useState } from 'react';
import { MapContainer, TileLayer, Polyline, Circle, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { bottleneckZones } from '../data/fleetData';

const MapUpdater = ({ center }) => {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
};

const MapView = ({ trips, selectedTrip, onSelectTrip, showHeatmap }) => {
  const [mapCenter] = useState([43.7, -79.42]);

  const activeTrip = selectedTrip ? trips.find((t) => t.id === selectedTrip) : null;

  return (
    <div className="map-container">
      <div className="map-legend">
        <div className="legend-item">
          <span className="legend-line actual"></span> Actual Route
        </div>
        <div className="legend-item">
          <span className="legend-line optimal"></span> Optimal Route
        </div>
        {showHeatmap && (
          <div className="legend-item">
            <span className="legend-dot"></span> Bottleneck Zone
          </div>
        )}
      </div>
      <MapContainer
        center={mapCenter}
        zoom={10}
        style={{ height: '100%', width: '100%', borderRadius: '12px' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {/* Bottleneck heatmap zones */}
        {showHeatmap &&
          bottleneckZones.map((zone, i) => (
            <Circle
              key={i}
              center={[zone.lat, zone.lng]}
              radius={zone.radius}
              pathOptions={{
                color: 'transparent',
                fillColor: `hsl(${(1 - zone.intensity) * 60}, 100%, 50%)`,
                fillOpacity: zone.intensity * 0.4,
              }}
            >
              <Popup>
                <strong>{zone.name}</strong>
                <br />
                Congestion: {Math.round(zone.intensity * 100)}%
              </Popup>
            </Circle>
          ))}

        {/* Show all trip routes faintly when no trip selected */}
        {!activeTrip &&
          trips.slice(0, 30).map((trip) => (
            <Polyline
              key={trip.id + '-actual'}
              positions={trip.actualRoute}
              pathOptions={{
                color: '#ef4444',
                weight: 1.5,
                opacity: 0.25,
              }}
              eventHandlers={{
                click: () => onSelectTrip(trip.id),
              }}
            />
          ))}

        {/* Selected trip - optimal route */}
        {activeTrip && (
          <>
            <Polyline
              positions={activeTrip.optimalRoute}
              pathOptions={{
                color: '#10b981',
                weight: 4,
                opacity: 0.9,
                dashArray: '8, 8',
              }}
            />
            <Polyline
              positions={activeTrip.actualRoute}
              pathOptions={{
                color: '#ef4444',
                weight: 4,
                opacity: 0.9,
              }}
            />
            <MapUpdater
              center={[
                (activeTrip.actualRoute[0][0] + activeTrip.actualRoute[activeTrip.actualRoute.length - 1][0]) / 2,
                (activeTrip.actualRoute[0][1] + activeTrip.actualRoute[activeTrip.actualRoute.length - 1][1]) / 2,
              ]}
            />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
