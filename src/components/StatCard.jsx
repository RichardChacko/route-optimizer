const StatCard = ({ icon, label, value, unit, trend, color }) => {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: color || 'var(--accent)' }}>
        {icon}
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">
          {value}
          {unit && <span className="stat-unit">{unit}</span>}
        </span>
        {trend && (
          <span className={`stat-trend ${trend > 0 ? 'negative' : 'positive'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last week
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
