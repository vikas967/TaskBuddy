// Dashboard par ek number dikhane wala chhota card (jaise "Total tasks: 7").

function StatCard({ label, value, color = "blue" }) {
  return (
    <div className={`stat-card stat-${color}`}>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default StatCard;
