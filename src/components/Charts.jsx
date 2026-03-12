import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { getVehicleStats, getDailyStats } from '../data/fleetData';

const CustomTooltip = ({ active, payload, label, suffix }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
            {suffix || ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const FuelWasteChart = () => {
  const data = getVehicleStats()
    .filter((v) => v.trips > 0)
    .slice(0, 10)
    .map((v) => ({
      name: v.name,
      driver: v.driver,
      fuelWasted: v.totalFuelWasted,
    }));

  const colors = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9'];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Fuel Cost Wasted by Vehicle</h3>
      <p className="chart-subtitle">Top 10 vehicles with highest fuel waste (CAD)</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} />
          <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
          <Tooltip content={<CustomTooltip suffix=" CAD" />} />
          <Bar dataKey="fuelWasted" name="Fuel Wasted" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const EfficiencyTrendChart = () => {
  const data = getDailyStats().map((d) => ({
    date: d.date.slice(5),
    efficiency: d.avgEfficiency,
    trips: d.trips,
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Daily Route Efficiency Trend</h3>
      <p className="chart-subtitle">Average efficiency score over February 2026</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} />
          <YAxis domain={[50, 100]} tick={{ fill: '#64748b', fontSize: 11 }} />
          <Tooltip content={<CustomTooltip suffix="%" />} />
          <Line
            type="monotone"
            dataKey="efficiency"
            name="Efficiency"
            stroke="#8b5cf6"
            strokeWidth={2.5}
            dot={{ r: 3, fill: '#8b5cf6' }}
            activeDot={{ r: 5, fill: '#a78bfa' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DistanceComparisonChart = () => {
  const vehicleStats = getVehicleStats()
    .filter((v) => v.trips > 0)
    .slice(0, 8);

  const data = vehicleStats.map((v) => ({
    name: v.name,
    wasted: v.totalDistanceWasted,
    efficiency: v.avgEfficiency,
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Distance Wasted by Vehicle</h3>
      <p className="chart-subtitle">Total extra kilometers driven vs optimal (km)</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} />
          <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
          <Tooltip content={<CustomTooltip suffix=" km" />} />
          <Bar dataKey="wasted" name="Distance Wasted" fill="#3b82f6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
