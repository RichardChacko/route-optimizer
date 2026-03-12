import { useState } from 'react';

const TripTable = ({ trips, selectedTrip, onSelectTrip }) => {
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [filter, setFilter] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const filteredTrips = trips.filter(
    (t) =>
      t.driver.toLowerCase().includes(filter.toLowerCase()) ||
      t.vehicleId.toLowerCase().includes(filter.toLowerCase()) ||
      t.vehicleName.toLowerCase().includes(filter.toLowerCase()) ||
      t.origin.toLowerCase().includes(filter.toLowerCase()) ||
      t.destination.toLowerCase().includes(filter.toLowerCase())
  );

  const sortedTrips = [...filteredTrips].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    const dir = sortDir === 'asc' ? 1 : -1;
    if (typeof aVal === 'number') return (aVal - bVal) * dir;
    return String(aVal).localeCompare(String(bVal)) * dir;
  });

  const SortIcon = ({ field }) => (
    <span className="sort-icon">
      {sortField === field ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}
    </span>
  );

  return (
    <div className="trip-table-container">
      <div className="table-header">
        <h3 className="chart-title">Trip Details</h3>
        <input
          type="text"
          placeholder="Search driver, vehicle, route..."
          className="table-search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="table-scroll">
        <table className="trip-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('date')}>
                Date <SortIcon field="date" />
              </th>
              <th onClick={() => handleSort('vehicleId')}>
                Vehicle <SortIcon field="vehicleId" />
              </th>
              <th onClick={() => handleSort('driver')}>
                Driver <SortIcon field="driver" />
              </th>
              <th>Route</th>
              <th onClick={() => handleSort('actualDistance')}>
                Actual <SortIcon field="actualDistance" />
              </th>
              <th onClick={() => handleSort('optimalDistance')}>
                Optimal <SortIcon field="optimalDistance" />
              </th>
              <th onClick={() => handleSort('distanceWasted')}>
                Wasted <SortIcon field="distanceWasted" />
              </th>
              <th onClick={() => handleSort('fuelWasted')}>
                Fuel Cost <SortIcon field="fuelWasted" />
              </th>
              <th onClick={() => handleSort('efficiency')}>
                Efficiency <SortIcon field="efficiency" />
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedTrips.map((trip) => (
              <tr
                key={trip.id}
                className={selectedTrip === trip.id ? 'selected' : ''}
                onClick={() => onSelectTrip(trip.id === selectedTrip ? null : trip.id)}
              >
                <td>{trip.date}</td>
                <td title={trip.vehicleId}>{trip.vehicleName}</td>
                <td>{trip.driver}</td>
                <td className="route-cell">
                  <span className="route-origin">{trip.origin.split(' ')[0]}</span>
                  <span className="route-arrow">→</span>
                  <span className="route-dest">{trip.destination.split(' ')[0]}</span>
                </td>
                <td>{trip.actualDistance} km</td>
                <td>{trip.optimalDistance} km</td>
                <td className="wasted">{trip.distanceWasted} km</td>
                <td className="fuel-cost">${trip.fuelWasted}</td>
                <td>
                  <span
                    className={`efficiency-badge ${
                      trip.efficiency >= 85 ? 'good' : trip.efficiency >= 70 ? 'warning' : 'poor'
                    }`}
                  >
                    {trip.efficiency}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TripTable;
