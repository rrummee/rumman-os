import { useNavigate } from "react-router-dom";

function DashboardTile({
  icon,
  title,
  value,
  subtitle,
  details = [],
  status,
  statusColor = "#2ecc71",
  accent = "#4fd1ff",
  link,
}) {
  const navigate = useNavigate();

  return (
    <div
      className="dashboard-tile"
      onClick={() => link && navigate(link)}
      style={{
        borderTop: `3px solid ${accent}`,
        cursor: link ? "pointer" : "default",
      }}
    >
      <div className="tile-header">
        <span
          className="tile-icon"
          style={{ color: accent }}
        >
          {icon}
        </span>

        <h3>{title}</h3>
      </div>

      {value && (
        <div className="tile-value">
          {value}
        </div>
      )}

      {subtitle && (
        <div className="tile-subtitle">
          {subtitle}
        </div>
      )}

      {details.length > 0 && (
        <div className="tile-details">
          {details.map((item, index) => (
            <div
              key={index}
              className="tile-row"
            >
              <span>{item.label}</span>

              <span>{item.value}</span>
            </div>
          ))}
        </div>
      )}

      {status && (
        <div className="tile-status">
          <span
            className="status-dot"
            style={{
              background: statusColor,
            }}
          ></span>

          <span>{status}</span>
        </div>
      )}
    </div>
  );
}

export default DashboardTile;